import { useState } from 'react';
import { request } from '../api/client';

export const useRedactionScan = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const scanPrompt = async (prompt) => {
    if (!prompt || !prompt.trim()) {
      setError('Prompt text cannot be empty.');
      return null;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await request({
        method: 'post',
        url: '/redaction/scan',
        data: { prompt },
      });
      setResult(data);
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to scan prompt for sensitive data.';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setResult(null);
    setError(null);
  };

  return { scanPrompt, loading, error, result, reset };
};

export default useRedactionScan;
