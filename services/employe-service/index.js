const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// GET all employes
app.get('/employes', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM employes ORDER BY numEmp ASC');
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

// GET one employe
app.get('/employes/:id', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM employes WHERE numEmp = ?', [req.params.id]);
    if (rows.length === 0) return res.status(404).json({ error: 'Employé non trouvé' });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create employe
app.post('/employes', async (req, res) => {
  const { nom, nombreJours, tauxJournalier } = req.body;
  if (!nom || !nombreJours || !tauxJournalier) {
    return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
  }
  try {
    const [result] = await pool.query(
      'INSERT INTO employes (nom, nombreJours, tauxJournalier) VALUES (?, ?, ?)',
      [nom, nombreJours, tauxJournalier]
    );
    const [newEmp] = await pool.query('SELECT * FROM employes WHERE numEmp = ?', [result.insertId]);
    res.status(201).json(newEmp[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update employe
app.put('/employes/:id', async (req, res) => {
  const { nom, nombreJours, tauxJournalier } = req.body;
  if (!nom || !nombreJours || !tauxJournalier) {
    return res.status(400).json({ error: 'Tous les champs sont obligatoires' });
  }
  try {
    const [result] = await pool.query(
      'UPDATE employes SET nom=?, nombreJours=?, tauxJournalier=? WHERE numEmp=?',
      [nom, nombreJours, tauxJournalier, req.params.id]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Employé non trouvé' });
    const [updated] = await pool.query('SELECT * FROM employes WHERE numEmp = ?', [req.params.id]);
    res.json(updated[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE employe
app.delete('/employes/:id', async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM employes WHERE numEmp = ?', [req.params.id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Employé non trouvé' });
    res.json({ message: 'Employé supprimé avec succès' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/health', (req, res) => res.json({ status: 'Employe Service running' }));

app.listen(PORT, () => console.log(`Employe Service running on port ${PORT}`));
