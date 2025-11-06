import React, { useState } from 'react';
import WeatherModule from './components/WeatherModule';
import CurrencyConverter from './components/CurrencyConverter';
import QuoteGenerator from './components/QuoteGenerator';

export default function App() {
  const [activeTab, setActiveTab] = useState('Weather');
  return (
    <div>
      <nav>
        <button onClick={() => setActiveTab('Weather')}>Weather</button>
        <button onClick={() => setActiveTab('Currency')}>Currency</button>
        <button onClick={() => setActiveTab('Quote')}>Quote</button>
      </nav>
      {activeTab === 'Weather' && <WeatherModule />}
      {activeTab === 'Currency' && <CurrencyConverter />}
      {activeTab === 'Quote' && <QuoteGenerator />}
    </div>
  );
}

