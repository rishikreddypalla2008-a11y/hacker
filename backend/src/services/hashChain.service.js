import crypto from 'crypto';
import { supabase } from '../config/supabase.js';

// Helper for deterministic JSON serialization
const canonicalJSON = (obj) => {
  if (obj === null || typeof obj !== 'object') {
    return JSON.stringify(obj);
  }
  if (Array.isArray(obj)) {
    return '[' + obj.map(canonicalJSON).join(',') + ']';
  }
  const keys = Object.keys(obj).sort();
  return '{' + keys.map((k) => JSON.stringify(k) + ':' + canonicalJSON(obj[k])).join(',') + '}';
};

// Cryptographic hash computation: sha256(prevHash + canonicalJSON(entry))
export const computeHash = (prevHash, entry) => {
  const payload = prevHash + canonicalJSON(entry);
  return crypto.createHash('sha256').update(payload).digest('hex');
};

// Genesis hash seed
const GENESIS_PREV_HASH = '0'.repeat(64);

// Append audit log entry (used centrally across controllers)
export const appendAuditEntry = async (eventType, userId = null, metadata = {}) => {
  try {
    // 1. Fetch latest entry to get previous hash
    const { data: latestRows, error: fetchErr } = await supabase
      .from('audit_log')
      .select('id, entry_hash')
      .order('id', { ascending: false })
      .limit(1);

    if (fetchErr) {
      console.error('[HashChain Service] Error fetching latest audit log row:', fetchErr);
    }

    const prevHash = latestRows && latestRows.length > 0 ? latestRows[0].entry_hash : GENESIS_PREV_HASH;

    // 2. Prepare entry object
    const entryObj = {
      event_type: eventType,
      user_id: userId,
      metadata: metadata || {},
    };

    // 3. Compute entry hash
    const entryHash = computeHash(prevHash, entryObj);

    // 4. Insert into database
    const { data: inserted, error: insertErr } = await supabase
      .from('audit_log')
      .insert({
        event_type: eventType,
        user_id: userId,
        metadata: metadata || {},
        prev_hash: prevHash,
        entry_hash: entryHash,
      })
      .select()
      .single();

    if (insertErr) {
      console.error('[HashChain Service] Error inserting audit log entry:', insertErr);
    }

    return inserted;
  } catch (err) {
    console.error('[HashChain Service] Append audit entry exception:', err);
  }
};

// Verify tamper-evident audit log chain
export const verifyAuditChain = async () => {
  const { data: logs, error } = await supabase
    .from('audit_log')
    .select('id, event_type, user_id, metadata, prev_hash, entry_hash')
    .order('id', { ascending: true });

  if (error) {
    throw new Error(`Failed to retrieve audit log table for verification: ${error.message}`);
  }

  if (!logs || logs.length === 0) {
    return { valid: true, count: 0 };
  }

  let expectedPrevHash = GENESIS_PREV_HASH;

  for (const row of logs) {
    // Verify previous hash pointer
    if (row.prev_hash !== expectedPrevHash) {
      return { valid: false, brokenAtId: row.id, reason: 'Previous hash pointer mismatch' };
    }

    // Recompute entry hash
    const entryObj = {
      event_type: row.event_type,
      user_id: row.user_id,
      metadata: row.metadata || {},
    };
    const computed = computeHash(expectedPrevHash, entryObj);

    if (row.entry_hash !== computed) {
      return { valid: false, brokenAtId: row.id, reason: 'Entry hash mismatch (tampering detected)' };
    }

    expectedPrevHash = row.entry_hash;
  }

  return { valid: true, count: logs.length };
};
