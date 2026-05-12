import React from 'react';

export default function EmployeTable({ salaires, stats, onEdit, onDelete }) {
  const formatNum = (n) => Number(n).toLocaleString('fr-MG') + ' Ar';

  return (
    <div className="table-card">
      <h2>📋 Liste des Employés</h2>
      {salaires.length === 0 ? (
        <p className="empty-msg">Aucun employé enregistré.</p>
      ) : (
        <>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Nom</th>
                  <th>Jours travaillés</th>
                  <th>Taux journalier</th>
                  <th>Salaire</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {salaires.map((emp) => (
                  <tr key={emp.numEmp}>
                    <td>{emp.numEmp}</td>
                    <td><strong>{emp.nom}</strong></td>
                    <td>{emp.nombreJours} j</td>
                    <td>{formatNum(emp.tauxJournalier)}</td>
                    <td className="salaire-cell">{formatNum(emp.salaire)}</td>
                    <td>
                      <button className="btn btn-edit" onClick={() => onEdit(emp)}>✏️</button>
                      <button className="btn btn-delete" onClick={() => onDelete(emp.numEmp)}>🗑️</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {stats && (
            <div className="stats-footer">
              <div className="stat-item total">
                <span>💰 Salaire Total</span>
                <strong>{formatNum(stats.salaireTotal)}</strong>
              </div>
              <div className="stat-item min">
                <span>⬇️ Salaire Min</span>
                <strong>{formatNum(stats.salaireMin)}</strong>
              </div>
              <div className="stat-item max">
                <span>⬆️ Salaire Max</span>
                <strong>{formatNum(stats.salaireMax)}</strong>
              </div>
              <div className="stat-item avg">
                <span>📊 Salaire Moyen</span>
                <strong>{formatNum(stats.salaireMoyen)}</strong>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
