import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function QuoteGenerator() {
  const [data, setData] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchQuote = () => {
    setIsLoading(true);
    setError('');
    axios.get('/api/quote')
      .then(res => {
        setData(res.data.quote);
        setIsLoading(false);
      })
      .catch(() => {
        setError('Failed to load quote');
        setIsLoading(false);
      });
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <div>
      <h2>Motivational Quote</h2>
      {isLoading ? (
        <div>Loading…</div>
      ) : error ? (
        <div style={{ color: 'red' }}>{error}</div>
      ) : (
        <div>"{data}"</div>
      )}
      <button onClick={fetchQuote}>New Quote</button>
    </div>
  );
}
