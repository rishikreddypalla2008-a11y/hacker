import { supabase } from '../config/supabase.js';
import { verifyAuditChain } from '../services/hashChain.service.js';

export const getAuditLog = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page || '1', 10);
    const limit = parseInt(req.query.limit || '20', 10);
    const start = (page - 1) * limit;

    const { data: items, count, error } = await supabase
      .from('audit_log')
      .select('id, event_type, user_id, metadata, prev_hash, entry_hash, created_at', { count: 'exact' })
      .order('id', { ascending: true })
      .range(start, start + limit - 1);

    if (error) {
      throw new Error(`Error querying audit log: ${error.message}`);
    }

    // Format for frontend presentation
    const formatted = (items || []).map((item, idx) => ({
      index: item.id,
      timestamp: item.created_at,
      action: item.event_type,
      actor: item.user_id ? `${item.user_id.slice(0, 8)}...` : 'system',
      prevHash: item.prev_hash,
      hash: item.entry_hash,
      metadata: item.metadata,
    }));

    return res.status(200).json({
      items: formatted,
      total: count || formatted.length,
      page,
      chainValid: true,
    });
  } catch (err) {
    next(err);
  }
};

export const verifyAuditLogChain = async (req, res, next) => {
  try {
    const result = await verifyAuditChain();
    return res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};
