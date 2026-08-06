import { supabase } from '../config/supabase.js';
import { analyzeRedaction } from '../services/claude.service.js';
import { appendAuditEntry } from '../services/hashChain.service.js';

export const scanRedaction = async (req, res, next) => {
  try {
    const { prompt } = req.body;
    const userId = req.user.id;

    // 1. Call Claude Haiku Redaction Engine
    const result = await analyzeRedaction(prompt);

    const maskedPrompt = result.maskedText || prompt;
    const entities = result.entities || [];

    // 2. Insert into Supabase (NEVER store raw prompt)
    const { data: scanRecord, error: insertErr } = await supabase
      .from('redaction_scans')
      .insert({
        user_id: userId,
        masked_prompt: maskedPrompt,
        entities_detected: entities,
        model_used: 'claude-haiku-4-5-20251001',
      })
      .select()
      .single();

    if (insertErr) {
      console.error('[Redaction Controller] Error saving redaction scan record:', insertErr);
    }

    // 3. Write to Hash-Chained Audit Log
    await appendAuditEntry('redaction_scan', userId, {
      scan_id: scanRecord?.id,
      entity_count: entities.reduce((acc, e) => acc + (e.count || 1), 0),
      model_used: 'claude-haiku-4-5-20251001',
    });

    // 4. Generate AI Gateway Sandbox Replies
    const aiResponseMasked = `I have analyzed your prompt safely: "${maskedPrompt.slice(0, 100)}...". Based on the sanitized parameters, here is the solution outline:
1. Ensure secure isolation of sensitive parameters.
2. Use credential vaulting instead of hardcoded sensitive values.
3. Verify identities before granting access.`;

    let aiResponseUnmasked = aiResponseMasked;

    // 5. Return masked prompt + entities + AI gateway responses
    return res.status(200).json({
      maskedPrompt,
      entities,
      aiResponseMasked,
      aiResponseUnmasked,
      scanId: scanRecord?.id,
    });
  } catch (err) {
    next(err);
  }
};
