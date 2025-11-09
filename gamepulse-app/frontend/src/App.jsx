import React, { useState, useEffect } from 'react';

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';

function App() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState('light');
  const [aiAnalysis, setAiAnalysis] = useState(null);
  const [userInput, setUserInput] = useState('');

  useEffect(() => {
    fetch(`${apiUrl}/stats`)
      .then(res => res.json())
      .then(data => {
        setStats(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleAnalyze = () => {
    fetch(`${apiUrl}/ai/analyze`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ input: userInput }),
    })
      .then(res => res.json())
      .then(data => setAiAnalysis(data.result));
  };

  return (
    <div className={theme}>
      <div style={{ padding: '1rem' }}>
        <button onClick={toggleTheme}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Theme
        </button>

        <h1>GamePulse - Statistiques et IA</h1>

        {loading ? (
          <p>Chargement des statistiques...</p>
        ) : stats ? (
          <div>
            <h2>Statistiques du joueur</h2>
            <p>Parties jouées : {stats.gamesPlayed}</p>
            <p>Victoires : {stats.wins}</p>
            <p>Défaites : {stats.losses}</p>
            <p>K/D : {stats.kdRatio}</p>
          </div>
        ) : (
          <p>Impossible de récupérer les statistiques.</p>
        )}

        <hr />

        <h2>Analyse IA personnalisée</h2>
        <textarea
          rows={4}
          cols={50}
          value={userInput}
          onChange={e => setUserInput(e.target.value)}
          placeholder="Entrez vos données ou questions ici"
        />
        <br />
        <button onClick={handleAnalyze}>Analyser</button>
        {aiAnalysis && (
          <div>
            <h3>Résultat IA :</h3>
            <p>{aiAnalysis}</p>
          </div>
        )}
      </div>

      <style jsx>{`
        .light {
          background-color: #f0f0f0;
          color: #222;
          min-height: 100vh;
        }
        .dark {
          background-color: #222;
          color: #f0f0f0;
          min-height: 100vh;
        }
        button {
          margin-bottom: 1rem;
          padding: 0.5rem 1rem;
          cursor: pointer;
        }
        textarea {
          margin-top: 0.5rem;
        }
      `}</style>
    </div>
  );
}

export default App;