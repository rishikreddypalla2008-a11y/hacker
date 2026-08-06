import { useState, useEffect, useCallback } from 'react';
import { request } from '../api/client';

export const useAdminStats = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [stats, setStats] = useState(null);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await request({
        method: 'get',
        url: '/admin/stats',
      });
      setStats(res);
    } catch (err) {
      setError('Failed to fetch admin metrics.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return { stats, loading, error, refresh: fetchStats };
};

export default useAdminStats;
