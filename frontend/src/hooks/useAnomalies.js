import { useState, useEffect, useCallback } from 'react';
import { request } from '../api/client';

export const useAnomalies = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [items, setItems] = useState([]);

  const fetchAnomalies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await request({
        method: 'get',
        url: '/admin/anomalies',
      });
      setItems(res.items || []);
    } catch (err) {
      setError('Failed to fetch behavioral anomaly data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnomalies();
  }, [fetchAnomalies]);

  return { items, loading, error, refresh: fetchAnomalies };
};

export default useAnomalies;
