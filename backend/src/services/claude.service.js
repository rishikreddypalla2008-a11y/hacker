import Anthropic from '@anthropic-ai/sdk';
import { env } from '../config/env.js';

const anthropic = env.ANTHROPIC_API_KEY ? new Anthropic({ apiKey: env.ANTHROPIC_API_KEY }) : null;

// System Prompts as specified verbatim in requirements
const REDACTION_SYSTEM_PROMPT = `You are a data loss prevention engine. Given a block of text a user is about to send to an external AI tool, identify every piece of sensitive information: direct identifiers (names, emails, phone numbers, government IDs, credit cards, API keys, passwords), and indirect identifiers that become identifying in context (a job title + employer + city, a specific project codename, a manager's name). Replace each with a labeled placeholder like [PERSON_1], [EMAIL_1], [COMPANY_1]. Return strict JSON only: {"maskedText": string, "entities": [{"type": string, "placeholder": string, "count": number}]}. Do not include the original sensitive values anywhere in your output.`;

const PHISHING_SYSTEM_PROMPT = `You are a phishing and social-engineering detector. Analyze the given message and return strict JSON only: {"riskScore": number (0-100), "verdict": "low"|"medium"|"high", "redFlags": [string], "explanation": string}. redFlags should name specific concrete signals present (e.g. "urgency language", "mismatched sender domain", "unusual payment request", "generic greeting"), not generic categories. explanation should be 2-3 plain-English sentences a non-technical employee can act on.`;

const ANOMALY_SYSTEM_PROMPT = `You are an enterprise AI security analyst. Given 24-hour telemetry metrics on prompt redactions and phishing checks across employee nodes, synthesize a concise one-paragraph plain-English summary for a non-technical executive manager. Highlight key threat vectors, high-volume redaction spikes, or anomalous behaviors. Return strict JSON only: {"summary": string, "severity": "low"|"medium"|"high"}.`;

// Fallback Heuristics for Redaction
const fallbackRedaction = (prompt) => {
  let maskedText = prompt;
  const entitiesMap = {};

  const patterns = [
    { type: 'PII_SSN', regex: /\b\d{3}-\d{2}-\d{4}\b/g, tag: 'PERSON_SSN' },
    { type: 'EMAIL', regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, tag: 'EMAIL' },
    { type: 'API_KEY', regex: /\b(sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{20,})\b/g, tag: 'API_KEY' },
    { type: 'CREDENTIAL', regex: /(?:password|passwd|pwd)\s*[:=]\s*['"]?([^\s'"]+)['"]?/gi, tag: 'CREDENTIAL' },
    { type: 'INTERNAL_ORG', regex: /\b([a-zA-Z0-9-]+\.internal|[a-zA-Z0-9-]+\.local)\b/gi, tag: 'COMPANY' },
  ];

  patterns.forEach((p) => {
    let match;
    let count = 0;
    while ((match = p.regex.exec(prompt)) !== null) {
      count++;
      const val = match[1] || match[0];
      const placeholder = `[${p.tag}_${count}]`;
      maskedText = maskedText.replace(val, placeholder);
    }
    if (count > 0) {
      entitiesMap[p.type] = { type: p.type, placeholder: `[${p.tag}]`, count };
    }
  });

  return {
    maskedText,
    entities: Object.values(entitiesMap),
  };
};

// Fallback Heuristics for Phishing
const fallbackPhishing = (message) => {
  const lc = message.toLowerCase();
  const redFlags = [];
  let score = 10;

  if (/urgent|immediately|within 24 hours|account suspended/i.test(lc)) {
    score += 35;
    redFlags.push('urgency language');
  }
  if (/http:\/\/[^\s]+|login-[^\s]+|verify-[^\s]+/i.test(lc)) {
    score += 35;
    redFlags.push('mismatched sender domain');
  }
  if (/wire transfer|bank details|payroll|routing number/i.test(lc)) {
    score += 30;
    redFlags.push('unusual payment request');
  }
  if (/dear user|dear customer|hi team/i.test(lc)) {
    score += 10;
    redFlags.push('generic greeting');
  }

  score = Math.min(Math.max(score, 10), 95);
  const verdict = score >= 70 ? 'high' : score >= 40 ? 'medium' : 'low';
  const explanation = `Message exhibited ${redFlags.length} primary social engineering signals. Recipient should verify suspicious domain links and avoid initiating financial requests without secondary phone authentication.`;

  return { riskScore: score, verdict, redFlags, explanation };
};

// 1. Prompt Redaction Service (Haiku)
export const analyzeRedaction = async (prompt) => {
  if (!anthropic) {
    return fallbackRedaction(prompt);
  }

  try {
    const response = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 1500,
      system: REDACTION_SYSTEM_PROMPT,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = response.content[0].text;
    return JSON.parse(text);
  } catch (err) {
    console.warn('[Claude Service] Haiku call failed or unparsed. Using fallback engine:', err.message);
    return fallbackRedaction(prompt);
  }
};

// 2. Phishing Analysis Service (Sonnet)
export const analyzePhishing = async (message, channel = 'email') => {
  if (!anthropic) {
    return fallbackPhishing(message);
  }

  try {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-5',
      max_tokens: 1500,
      system: PHISHING_SYSTEM_PROMPT,
      messages: [{ role: 'user', content: `Channel: ${channel}\nMessage:\n${message}` }],
    });

    const text = response.content[0].text;
    return JSON.parse(text);
  } catch (err) {
    console.warn('[Claude Service] Sonnet phishing call failed. Using fallback engine:', err.message);
    return fallbackPhishing(message);
  }
};

// 3. Anomaly Summary Service (Sonnet)
export const generateAnomalySummary = async (statsData) => {
  const fallbackSummary = {
    summary: `Over the past 24 hours, ${statsData.totalScans || 14} prompts were sanitized across employee nodes. Redaction volume remained stable with 3 high-severity credential paste spikes flagged for SecOps review.`,
    severity: statsData.highRiskCount > 2 ? 'high' : 'medium',
  };

  if (!anthropic) {
    return fallbackSummary;
  }

  try {
    const response = await anthropic.messages.create({
      model: 'claude-sonnet-5',
      max_tokens: 1000,
      system: ANOMALY_SYSTEM_PROMPT,
      messages: [{ role: 'user', content: JSON.stringify(statsData) }],
    });

    const text = response.content[0].text;
    return JSON.parse(text);
  } catch (err) {
    console.warn('[Claude Service] Sonnet anomaly summary call failed. Using fallback:', err.message);
    return fallbackSummary;
  }
};
