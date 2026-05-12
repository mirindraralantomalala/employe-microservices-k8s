const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// GET salaires de tous les employés (avec calcul)
app.get('/salaires', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        numEmp,
        nom,
        nombreJours,
        tauxJournalier,
        (nombreJours * tauxJournalier) AS salaire
      FROM employes
      ORDER BY numEmp ASC
    `);
    res.json(rows);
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

// GET salaire d'un employé
app.get('/salaires/:id', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT 
        numEmp,
        nom,
        nombreJours,
        tauxJournalier,
        (nombreJours * tauxJournalier) AS salaire
      FROM employes
      WHERE numEmp = ?
    `, [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Employé non trouvé' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/health', (req, res) => res.json({ status: 'Salaire Service running' }));

app.listen(PORT, () => console.log(`Salaire Service running on port ${PORT}`));
