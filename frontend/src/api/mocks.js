// SafeEyeAI Realistic Mock Service

// Utility to simulate network latency
const delay = (ms = 500) => new Promise((resolve) => setTimeout(resolve, ms));

// Hash simulation helper (SHA-256 style 64-char hex strings)
const pseudoHash = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  const hex = Math.abs(hash).toString(16).padStart(8, '0');
  return `0x${hex}${hex.split('').reverse().join('')}e9a4f7832b8c91a0c4f1d2e3f4a5b6c7d8e9f0`;
};

// Initial Mock Users & State
const DEFAULT_USERS = [
  { id: 'usr_emp_01', name: 'Alex Rivera', email: 'alex.rivera@safeeyecorp.internal', role: 'employee' },
  { id: 'usr_adm_01', name: 'Elena Rostova (SecOps)', email: 'elena.admin@safeeyecorp.internal', role: 'admin' },
];

let mockScans = [
  {
    id: 'scn_101',
    type: 'redaction',
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    prompt: 'Help me debug this database script connecting to prod-db-primary.internal with admin password SuperSecret123! and user John Doe (ssn 000-12-3456).',
    maskedPrompt: 'Help me debug this database script connecting to [INTERNAL_ORG] with admin password [CREDENTIAL] and user [PERSON] (ssn [PII_SSN]).',
    entityCount: 4,
    riskLevel: 'high',
    actor: 'alex.rivera@safeeyecorp.internal',
  },
  {
    id: 'scn_102',
    type: 'phishing',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    prompt: 'URGENT: Your SafeEye account has been compromised! Click http://login-safeeye-security-check.com/verify to restore access within 2 hours or your salary account will be frozen.',
    riskScore: 92,
    riskLevel: 'critical',
    actor: 'sarah.chen@safeeyecorp.internal',
  },
  {
    id: 'scn_103',
    type: 'redaction',
    timestamp: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
    prompt: 'Summarize customer feedback for Acme Corp. Contact person is jane.smith@acme-global.com, phone +1 (555) 019-2834.',
    maskedPrompt: 'Summarize customer feedback for [INTERNAL_ORG]. Contact person is [EMAIL], phone [PHONE].',
    entityCount: 3,
    riskLevel: 'medium',
    actor: 'alex.rivera@safeeyecorp.internal',
  },
  {
    id: 'scn_104',
    type: 'phishing',
    timestamp: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
    prompt: 'Hi Team, please find attached the quarterly product roadmap document for Q3 review.',
    riskScore: 12,
    riskLevel: 'low',
    actor: 'david.kim@safeeyecorp.internal',
  }
];

let mockAnomalies = [
  {
    id: 'anom_01',
    timestamp: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
    severity: 'critical',
    user: 'j***@safeeyecorp.internal',
    summary: 'High-frequency secret leakage attempt: 14 API keys pasted into external prompt within 3 minutes.',
    details: 'Originating IP 192.168.1.104 routed via unverified proxy node.',
  },
  {
    id: 'anom_02',
    timestamp: new Date(Date.now() - 1000 * 60 * 85).toISOString(),
    severity: 'high',
    user: 'a***@safeeyecorp.internal',
    summary: 'Off-hours bulk prompt submission containing proprietary source code modules.',
    details: 'Submitted at 03:14 AM local time from unrecognized device browser fingerprint.',
  },
  {
    id: 'anom_03',
    timestamp: new Date(Date.now() - 1000 * 60 * 240).toISOString(),
    severity: 'medium',
    user: 'm***@safeeyecorp.internal',
    summary: 'Repeated spear-phishing payload paste matching known invoice scam signature.',
    details: 'Message contained domain spoofing targeting finance department.',
  },
];

// Hash Chain initialization
let mockAuditLog = [
  {
    index: 1,
    timestamp: new Date(Date.now() - 1000 * 60 * 500).toISOString(),
    action: 'SYSTEM_INITIALIZATION',
    actor: 'system@safeeye.internal',
    prevHash: '0000000000000000000000000000000000000000000000000000000000000000',
    hash: pseudoHash('GENESIS_NODE_0'),
  },
  {
    index: 2,
    timestamp: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
    action: 'PROMPT_REDACTION_EXECUTED',
    actor: 'a***@safeeyecorp.internal',
    prevHash: pseudoHash('GENESIS_NODE_0'),
    hash: pseudoHash('LOG_ENTRY_2'),
  },
  {
    index: 3,
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    action: 'CRITICAL_PHISHING_FLAGGED',
    actor: 's***@safeeyecorp.internal',
    prevHash: pseudoHash('LOG_ENTRY_2'),
    hash: pseudoHash('LOG_ENTRY_3'),
  },
  {
    index: 4,
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    action: 'PROMPT_REDACTION_EXECUTED',
    actor: 'a***@safeeyecorp.internal',
    prevHash: pseudoHash('LOG_ENTRY_3'),
    hash: pseudoHash('LOG_ENTRY_4'),
  },
];

// Helper to calculate PII and redaction entities
const detectEntities = (text) => {
  const entities = [];
  
  // SSN pattern
  const ssnRegex = /\b\d{3}-\d{2}-\d{4}\b/g;
  let match;
  while ((match = ssnRegex.exec(text)) !== null) {
    entities.push({ text: match[0], type: 'PII_SSN', span: [match.index, match.index + match[0].length] });
  }

  // Email pattern
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
  while ((match = emailRegex.exec(text)) !== null) {
    entities.push({ text: match[0], type: 'EMAIL', span: [match.index, match.index + match[0].length] });
  }

  // API Key pattern (sk-..., ghp_..., secret_..., bearer ...)
  const apiKeyRegex = /\b(sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16})\b/g;
  while ((match = apiKeyRegex.exec(text)) !== null) {
    entities.push({ text: match[0], type: 'API_KEY', span: [match.index, match.index + match[0].length] });
  }

  // Password / Credentials
  const passwordRegex = /(?:password|passwd|pwd|secret)\s*[:=]\s*['"]?([^\s'"]+)['"]?/gi;
  while ((match = passwordRegex.exec(text)) !== null) {
    if (match[1]) {
      const startPos = match.index + match[0].indexOf(match[1]);
      entities.push({ text: match[1], type: 'CREDENTIAL', span: [startPos, startPos + match[1].length] });
    }
  }

  // Internal Domains / Org URLs
  const internalOrgRegex = /\b([a-zA-Z0-9-]+\.internal|[a-zA-Z0-9-]+\.local|acme-global\.com)\b/gi;
  while ((match = internalOrgRegex.exec(text)) !== null) {
    entities.push({ text: match[0], type: 'INTERNAL_ORG', span: [match.index, match.index + match[0].length] });
  }

  // Names (e.g. John Doe, Jane Smith, Alex Rivera)
  const nameRegex = /\b(John Doe|Jane Smith|Robert Johnson|Alice Williams|Michael Brown)\b/gi;
  while ((match = nameRegex.exec(text)) !== null) {
    entities.push({ text: match[0], type: 'PERSON', span: [match.index, match.index + match[0].length] });
  }

  // Credit card pattern
  const ccRegex = /\b\d{4}[- ]?\d{4}[- ]?\d{4}[- ]?\d{4}\b/g;
  while ((match = ccRegex.exec(text)) !== null) {
    entities.push({ text: match[0], type: 'CREDIT_CARD', span: [match.index, match.index + match[0].length] });
  }

  // Sort entities by index ascending
  entities.sort((a, b) => a.span[0] - b.span[0]);

  // Fallback entity detection if text contains suspicious words but no exact regex match
  if (entities.length === 0 && (text.toLowerCase().includes('password') || text.toLowerCase().includes('secret') || text.toLowerCase().includes('token'))) {
    const words = text.split(' ');
    const secretWord = words.find(w => w.length > 5 && !['password', 'secret', 'token'].includes(w.toLowerCase()));
    if (secretWord) {
      const idx = text.indexOf(secretWord);
      entities.push({ text: secretWord, type: 'INDIRECT_SECRET', span: [idx, idx + secretWord.length] });
    }
  }

  return entities;
};

// Generate masked text based on detected entities
const buildMaskedPrompt = (text, entities) => {
  if (entities.length === 0) return text;
  
  let masked = '';
  let lastIdx = 0;

  entities.forEach((entity) => {
    const [start, end] = entity.span;
    masked += text.slice(lastIdx, start);
    masked += `[${entity.type}]`;
    lastIdx = end;
  });

  masked += text.slice(lastIdx);
  return masked;
};

// Phishing analysis engine simulation
const analyzePhishingText = (message, sender = '', subject = '') => {
  const flags = [];
  let score = 5; // Base minimal score
  const fullContent = `${subject} ${sender} ${message}`.toLowerCase();

  if (/urgent|immediately|within 24 hours|account suspended|verify now|action required/i.test(fullContent)) {
    score += 30;
    flags.push({
      label: 'Urgency & Pressure Language',
      explanation: 'Demands immediate compliance with threats of account freezing or penalties.',
    });
  }

  if (/http:\/\/[^\s]+|bit\.ly|tinyurl|login-[^\s]+|verify-[^\s]+/i.test(fullContent)) {
    score += 35;
    flags.push({
      label: 'Suspicious / Spoofed URL',
      explanation: 'Contains non-standard domain structure or shortened links masquerading as internal authentication portals.',
    });
  }

  if (/wire transfer|gift card|invoice|bank details|payroll|routing number/i.test(fullContent)) {
    score += 25;
    flags.push({
      label: 'Financial Transaction Request',
      explanation: 'Solicits high-risk financial actions or sensitive routing numbers via unverified communication channels.',
    });
  }

  if (/password|ssn|credential|security code|otp|token|log in/i.test(fullContent)) {
    score += 20;
    flags.push({
      label: 'Credential Harvesting Attempt',
      explanation: 'Prompts recipient to disclose authentication credentials, passwords, or one-time verification tokens.',
    });
  }

  if (sender && !sender.endsWith('@safeeyecorp.com') && /safeeye|security|admin/i.test(sender)) {
    score += 25;
    flags.push({
      label: 'Sender Domain Spoofing',
      explanation: 'Sender display name claims to be SafeEye Security but email domain originates from external server.',
    });
  }

  score = Math.min(Math.max(score, 5), 98);

  let riskLevel = 'low';
  let recommendation = 'Message appears clean. No immediate threat indicators detected.';

  if (score >= 80) {
    riskLevel = 'critical';
    recommendation = 'DO NOT CLICK LINKS OR REPLY. Immediately report this message to SecOps via the button below.';
  } else if (score >= 55) {
    riskLevel = 'high';
    recommendation = 'High probability of social engineering. Verify sender through secondary phone/Slack channel.';
  } else if (score >= 30) {
    riskLevel = 'medium';
    recommendation = 'Exercise caution. Validate suspicious links before interacting with attached contents.';
  }

  return { riskScore: score, riskLevel, flags, recommendation };
};

// Main Mock Request Handler
export const handleMockRequest = async (config) => {
  await delay(450); // Realistic short network delay

  const { method, url, data } = config;
  const parsedData = typeof data === 'string' ? JSON.parse(data) : data;

  // 1. Auth Login
  if (method === 'post' && url.includes('/auth/login')) {
    const { email, password } = parsedData || {};
    const existing = DEFAULT_USERS.find((u) => u.email.toLowerCase() === email?.toLowerCase());
    const user = existing || {
      id: `usr_${Date.now()}`,
      name: email?.split('@')[0] || 'Demo User',
      email: email || 'user@aegiscorp.internal',
      role: email?.includes('admin') ? 'admin' : 'employee',
    };
    return {
      user,
      token: `mock_jwt_token_${user.role}_${Date.now()}`,
    };
  }

  // 2. Auth Register
  if (method === 'post' && url.includes('/auth/register')) {
    const { name, email, role } = parsedData || {};
    const user = {
      id: `usr_${Date.now()}`,
      name: name || 'New User',
      email: email || 'new.user@aegiscorp.internal',
      role: role || (email?.includes('admin') ? 'admin' : 'employee'),
    };
    return {
      user,
      token: `mock_jwt_token_${user.role}_${Date.now()}`,
    };
  }

  // 3. Auth Me
  if (method === 'get' && url.includes('/auth/me')) {
    const userStr = localStorage.getItem('aegis_user');
    const user = userStr ? JSON.parse(userStr) : DEFAULT_USERS[0];
    return { user };
  }

  // 4. Prompt Redaction Scan
  if (method === 'post' && url.includes('/redaction/scan')) {
    const { prompt } = parsedData || {};
    const entities = detectEntities(prompt || '');
    const maskedPrompt = buildMaskedPrompt(prompt || '', entities);

    // AI Response generation
    const aiResponseMasked = `I have analyzed your prompt safely: "${maskedPrompt.slice(0, 100)}...". Based on the sanitized parameters, here is the solution outline: 
1. Ensure secure isolation of [INTERNAL_ORG].
2. Use credential vaulting instead of hardcoded strings like [CREDENTIAL].
3. Verify identities for [PERSON] prior to granting access.`;

    let aiResponseUnmasked = aiResponseMasked;
    entities.forEach((ent) => {
      aiResponseUnmasked = aiResponseUnmasked.replaceAll(`[${ent.type}]`, ent.text);
    });

    // Record into scan history
    const userStr = localStorage.getItem('aegis_user');
    const currentUser = userStr ? JSON.parse(userStr) : DEFAULT_USERS[0];
    
    const newScan = {
      id: `scn_${Date.now()}`,
      type: 'redaction',
      timestamp: new Date().toISOString(),
      prompt,
      maskedPrompt,
      entityCount: entities.length,
      riskLevel: entities.length > 2 ? 'high' : entities.length > 0 ? 'medium' : 'low',
      actor: currentUser.email,
    };
    mockScans.unshift(newScan);

    // Append to Hash Chain Audit Log
    const lastHash = mockAuditLog[mockAuditLog.length - 1]?.hash || '0x000';
    const newIndex = mockAuditLog.length + 1;
    const newLog = {
      index: newIndex,
      timestamp: new Date().toISOString(),
      action: 'PROMPT_REDACTION_EXECUTED',
      actor: `${currentUser.email.slice(0, 2)}***@aegiscorp.internal`,
      prevHash: lastHash,
      hash: pseudoHash(`LOG_ENTRY_${newIndex}_${Date.now()}`),
    };
    mockAuditLog.push(newLog);

    return {
      maskedPrompt,
      entities,
      aiResponseMasked,
      aiResponseUnmasked,
    };
  }

  // 5. Phishing Analyze
  if (method === 'post' && url.includes('/phishing/analyze')) {
    const { message, sender, subject } = parsedData || {};
    const analysis = analyzePhishingText(message || '', sender, subject);

    const userStr = localStorage.getItem('aegis_user');
    const currentUser = userStr ? JSON.parse(userStr) : DEFAULT_USERS[0];

    const newScan = {
      id: `scn_${Date.now()}`,
      type: 'phishing',
      timestamp: new Date().toISOString(),
      prompt: message,
      riskScore: analysis.riskScore,
      riskLevel: analysis.riskLevel,
      actor: currentUser.email,
    };
    mockScans.unshift(newScan);

    // Append to Audit Log if high/critical risk
    if (analysis.riskLevel === 'high' || analysis.riskLevel === 'critical') {
      const lastHash = mockAuditLog[mockAuditLog.length - 1]?.hash || '0x000';
      const newIndex = mockAuditLog.length + 1;
      mockAuditLog.push({
        index: newIndex,
        timestamp: new Date().toISOString(),
        action: `${analysis.riskLevel.toUpperCase()}_PHISHING_DETECTED`,
        actor: `${currentUser.email.slice(0, 2)}***@aegiscorp.internal`,
        prevHash: lastHash,
        hash: pseudoHash(`LOG_ENTRY_${newIndex}_${Date.now()}`),
      });
    }

    return analysis;
  }

  // 6. Get Scans History
  if (method === 'get' && url.includes('/scans')) {
    const urlObj = new URL(`http://localhost${url}`);
    const typeFilter = urlObj.searchParams.get('type');
    const page = parseInt(urlObj.searchParams.get('page') || '1', 10);
    const limit = 10;

    let filtered = mockScans;
    if (typeFilter && typeFilter !== 'all') {
      filtered = filtered.filter((s) => s.type === typeFilter);
    }

    const start = (page - 1) * limit;
    const items = filtered.slice(start, start + limit);

    return {
      items,
      total: filtered.length,
      page,
    };
  }

  // 7. Admin Stats
  if (method === 'get' && url.includes('/admin/stats')) {
    return {
      scansOverTime: [
        { date: 'Mon', count: 42, redactions: 28 },
        { date: 'Tue', count: 58, redactions: 39 },
        { date: 'Wed', count: 74, redactions: 51 },
        { date: 'Thu', count: 65, redactions: 44 },
        { date: 'Fri', count: 89, redactions: 62 },
        { date: 'Sat', count: 24, redactions: 15 },
        { date: 'Sun', count: 31, redactions: 20 },
      ],
      riskBreakdown: [
        { label: 'Low Risk', value: 45, color: '#10b981' },
        { label: 'Medium Risk', value: 30, color: '#f59e0b' },
        { label: 'High Risk', value: 18, color: '#ef4444' },
        { label: 'Critical Risk', value: 7, color: '#b91c1c' },
      ],
      kpis: {
        totalScans: mockScans.length + 380,
        redactionsToday: 64,
        highRiskThisWeek: 12,
        activeAnomalies: mockAnomalies.length,
      },
    };
  }

  // 8. Admin Behavioral Anomalies
  if (method === 'get' && url.includes('/admin/anomalies')) {
    return { items: mockAnomalies };
  }

  // 9. Audit Log
  if (method === 'get' && url.includes('/audit-log')) {
    return {
      items: mockAuditLog,
      chainValid: true,
    };
  }

  // Default fallback mock
  return { status: 'ok', message: 'Mock endpoint operational' };
};
