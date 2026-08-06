import { supabase } from '../config/supabase.js';
import { generateAnomalySummary } from '../services/claude.service.js';
import { appendAuditEntry } from '../services/hashChain.service.js';

export const getAnomalySummary = async (req, res, next) => {
  try {
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

    // 1. Query last-24h redaction scans count
    const { data: redactions } = await supabase
      .from('redaction_scans')
      .select('id, user_id, created_at')
      .gte('created_at', twentyFourHoursAgo);

    // 2. Query last-24h phishing analyses count
    const { data: phishing } = await supabase
      .from('phishing_analyses')
      .select('id, user_id, verdict, risk_score, created_at')
      .gte('created_at', twentyFourHoursAgo);

    const totalScans = (redactions?.length || 0) + (phishing?.length || 0);
    const highRiskCount = (phishing || []).filter((p) => p.verdict === 'high' || p.verdict === 'critical').length;

    const statsData = {
      totalScans,
      redactionsCount: redactions?.length || 0,
      phishingCount: phishing?.length || 0,
      highRiskCount,
    };

    // 3. Send stats to Claude Sonnet for plain-English executive summary
    const summaryResult = await generateAnomalySummary(statsData);

    // 4. Insert resulting flag into `anomaly_flags`
    const { data: newFlag } = await supabase
      .from('anomaly_flags')
      .insert({
        user_id: req.user.id,
        flag_type: '24H_EXECUTIVE_SUMMARY',
        severity: summaryResult.severity || 'medium',
        summary: summaryResult.summary,
      })
      .select()
      .single();

    // Fetch existing anomaly flags list
    const { data: flagsList } = await supabase
      .from('anomaly_flags')
      .select('id, user_id, flag_type, severity, summary, created_at')
      .order('created_at', { ascending: false })
      .limit(10);

    return res.status(200).json({
      summary: summaryResult.summary,
      severity: summaryResult.severity,
      stats: statsData,
      items: flagsList || [newFlag],
    });
  } catch (err) {
    next(err);
  }
};
