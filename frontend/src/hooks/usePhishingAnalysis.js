import { useState } from 'react';
import { request } from '../api/client';

export const usePhishingAnalysis = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);

  const analyzeMessage = async ({ message, sender, subject }) => {
    if (!message || !message.trim()) {
      setError('Message content cannot be empty.');
      return null;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await request({
        method: 'post',
        url: '/phishing/analyze',
        data: { message, sender, subject },
      });
      setResult(data);
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to analyze suspicious message.';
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

  return { analyzeMessage, loading, error, result, reset };
};

export default usePhishingAnalysis;
