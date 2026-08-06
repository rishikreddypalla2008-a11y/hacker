import { useState, useEffect, useCallback } from 'react';
import { request } from '../api/client';

export const useAuditLog = (page = 1) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [data, setData] = useState({ items: [], chainValid: true });

  const fetchAuditLog = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await request({
        method: 'get',
        url: `/audit-log?page=${page}`,
      });
      setData(res);
    } catch (err) {
      setError('Failed to retrieve audit log hash chain.');
    } finally {
      setLoading(false);
    }
  }, [page]);

  useEffect(() => {
    fetchAuditLog();
  }, [fetchAuditLog]);

  return { ...data, loading, error, refresh: fetchAuditLog };
};

export default useAuditLog;
