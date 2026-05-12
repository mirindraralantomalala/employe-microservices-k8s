const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3003;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// GET toutes les statistiques
app.get('/stats', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT
        SUM(nombreJours * tauxJournalier) AS salaireTotal,
        MIN(nombreJours * tauxJournalier) AS salaireMin,
        MAX(nombreJours * tauxJournalier) AS salaireMax,
        AVG(nombreJours * tauxJournalier) AS salaireMoyen,
        COUNT(*) AS nombreEmployes
      FROM employes
    `);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/stress', (req, res) => {
  let total = 0;

  for (let i = 0; i < 1000000000; i++) {
    total += i;
  }

  res.json({ total });
});

// GET salaire total
app.get('/stats/total', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT SUM(nombreJours * tauxJournalier) AS salaireTotal FROM employes
    `);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET salaire minimal
app.get('/stats/min', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT nom, (nombreJours * tauxJournalier) AS salaireMin 
      FROM employes 
      ORDER BY (nombreJours * tauxJournalier) ASC 
      LIMIT 1
    `);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET salaire maximal
app.get('/stats/max', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT nom, (nombreJours * tauxJournalier) AS salaireMax 
      FROM employes 
      ORDER BY (nombreJours * tauxJournalier) DESC 
      LIMIT 1
    `);
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET données pour graphique (par employé)
app.get('/stats/chart', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT nom, (nombreJours * tauxJournalier) AS salaire
      FROM employes
      ORDER BY salaire DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/health', (req, res) => res.json({ status: 'Stat Service running' }));

app.listen(PORT, () => console.log(`Stat Service running on port ${PORT}`));
