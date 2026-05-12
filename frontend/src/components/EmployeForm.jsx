import React, { useState, useEffect } from 'react';

const initialState = { nom: '', nombreJours: '', tauxJournalier: '' };

export default function EmployeForm({ onSubmit, editData, onCancel }) {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editData) {
      setForm({
        nom: editData.nom,
        nombreJours: editData.nombreJours,
        tauxJournalier: editData.tauxJournalier,
      });
    } else {
      setForm(initialState);
    }
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
    setForm(initialState);
  };

  return (
    <div className="form-card">
      <h2>{editData ? '✏️ Modifier un Employé' : '➕ Ajouter un Employé'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-group">
            <label>Nom complet</label>
            <input
              type="text"
              name="nom"
              value={form.nom}
              onChange={handleChange}
              placeholder="Ex: Jean Dupont"
              required
            />
          </div>
          <div className="form-group">
            <label>Nombre de jours</label>
            <input
              type="number"
              name="nombreJours"
              value={form.nombreJours}
              onChange={handleChange}
              placeholder="Ex: 22"
              min="1"
              required
            />
          </div>
          <div className="form-group">
            <label>Taux journalier (Ar)</label>
            <input
              type="number"
              name="tauxJournalier"
              value={form.tauxJournalier}
              onChange={handleChange}
              placeholder="Ex: 5000"
              min="0"
              step="0.01"
              required
            />
          </div>
        </div>
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editData ? 'Mettre à jour' : 'Ajouter'}
          </button>
          {editData && (
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Annuler
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
