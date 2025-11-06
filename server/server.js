// server/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors());

const PORT = process.env.PORT || 3001;

// Mock quotes for /api/quote
const quotes = [
  "The only way to do great work is to love what you do.",
  "Success is not in what you have, but who you are.",
  "Opportunities don't happen, you create them."
];

// GET /api/quote
app.get('/api/quote', (req, res) => {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  res.json({ quote: quotes[randomIndex] });
});

// GET /api/weather
app.get('/api/weather', async (req, res) => {
  try {
    const API_KEY = process.env.OPENWEATHER_API_KEY;
    const city = 'London';
    const url = 'https://api.openweathermap.org/data/3.0/onecall?lat={lat}&lon={lon}&lang={lang}';
    const response = await axios.get(url);
    const { temp } = response.data.main;
    const condition = response.data.weather[0].description;
    res.json({ temperature: temp, condition });
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch weather data.' });
  }
})


app.get('/api/currency', async (req, res) => {
  try {
    const { amount } = req.query;
    const API_KEY = process.env.EXCHANGERATE_API_KEY;
    const url = `https://v6.exchangerate-api.com/v6/${f523aa95cdd31776d1e445b9}/latest/INR`;
    const response = await axios.get(url);
    const usdRate = response.data.conversion_rates.USD;
    const eurRate = response.data.conversion_rates.EUR;
    res.json({
      usd: (amount * usdRate).toFixed(2),
      eur: (amount * eurRate).toFixed(2)
    });
  } catch (error) {
    res.status(500).json({ error: 'Could not fetch currency data.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
