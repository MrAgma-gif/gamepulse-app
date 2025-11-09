const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Mock data for stats
const mockStats = {
  gamesPlayed: 120,
  wins: 78,
  losses: 42,
  kdRatio: 1.45,
};

app.get('/stats', (req, res) => {
  res.json(mockStats);
});

app.post('/ai/analyze', (req, res) => {
  const { input } = req.body;
  // Fake AI analysis logic
  const result = `Analyse personnalisée de votre saisie: "${input}". Très prometteur !`;
  res.json({ result });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});