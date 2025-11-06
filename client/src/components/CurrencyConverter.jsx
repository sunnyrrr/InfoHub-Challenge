import React, { useState } from 'react';
import axios from 'axios';

export default function CurrencyConverter() {
  const [amount, setAmount] = useState('');
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleConvert = () => {
    setIsLoading(true);
    setError('');
    axios.get(`/api/currency?amount=${amount}`)
      .then(res => {
        setData(res.data);
        setIsLoading(false);
      })
      .catch(() => {
        setError('Failed to convert currency');
        setIsLoading(false);
      });
  };

  return (
    <div>
      <h2>Currency Converter</h2>
      <input
        type="number"
        value={amount}
        placeholder="INR amount"
        onChange={e => setAmount(e.target.value)}
      />
      <button onClick={handleConvert}>Convert</button>
      {isLoading && <div>Loading...</div>}
      {error && <div style={{ color: 'red' }}>{error}</div>}
      {data && (
        <div>
          <div>USD: {data.usd}</div>
          <div>EUR: {data.eur}</div>
        </div>
      )}
    </div>
  );
}
