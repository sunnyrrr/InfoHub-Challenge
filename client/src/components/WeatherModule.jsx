import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function WeatherModule() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setIsLoading(true);
    axios.get('/api/weather')
      .then(res => {
        setData(res.data);
        setIsLoading(false);
      })
      .catch(() => {
        setError('Failed to load weather data');
        setIsLoading(false);
      });
  }, []);

  if (isLoading) return <div>Loading weather...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;
  return (
    <div>
      <h2>Weather</h2>
      <div>Temperature: {data.temperature}°C</div>
      <div>Condition: {data.condition}</div>
    </div>
  );
}
