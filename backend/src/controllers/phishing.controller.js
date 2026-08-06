import { supabase } from '../config/supabase.js';
import { analyzePhishing } from '../services/claude.service.js';
import { appendAuditEntry } from '../services/hashChain.service.js';

export const analyzePhishingController = async (req, res, next) => {
  try {
    const { message, channel = 'email' } = req.body;
    const userId = req.user.id;

    // 1. Call Claude Sonnet Phishing Detector
    const analysis = await analyzePhishing(message, channel);

    const { riskScore, verdict, redFlags, explanation } = analysis;

    // 2. Store in database
    const { data: record, error: insertErr } = await supabase
      .from('phishing_analyses')
      .insert({
        user_id: userId,
        channel,
        risk_score: riskScore,
        verdict,
        red_flags: redFlags || [],
        explanation,
      })
      .select()
      .single();

    if (insertErr) {
      console.error('[Phishing Controller] Error saving analysis record:', insertErr);
    }

    // 3. Write to Audit Log
    await appendAuditEntry('phishing_analysis', userId, {
      analysis_id: record?.id,
      risk_score: riskScore,
      verdict,
      red_flags_count: (redFlags || []).length,
    });

    // 4. Return full analysis
    return res.status(200).json({
      riskScore,
      verdict,
      riskLevel: verdict, // Alias for frontend compatibility
      redFlags: (redFlags || []).map((f) => ({ label: f, explanation: `Detected signal: ${f}` })),
      flags: (redFlags || []).map((f) => ({ label: f, explanation: `Detected signal: ${f}` })),
      explanation,
      recommendation:
        verdict === 'high'
          ? 'DO NOT CLICK LINKS OR REPLY. Immediately report message to SecOps.'
          : verdict === 'medium'
          ? 'Exercise caution. Validate sender identity before taking action.'
          : 'Message appears clean. No threat indicators detected.',
      analysisId: record?.id,
    });
  } catch (err) {
    next(err);
  }
};
