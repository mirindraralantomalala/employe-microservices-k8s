import React, { useState, useEffect, useCallback } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

import EmployeForm from './components/EmployeForm';
import EmployeTable from './components/EmployeTable';
import SalaireChart from './components/SalaireChart';
import {
  getAllSalaires,
  getStats,
  getChartData,
  createEmploye,
  updateEmploye,
  deleteEmploye,
} from './services/api';

export default function App() {
  const [salaires, setSalaires] = useState([]);
  const [stats, setStats] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [editData, setEditData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchAll = useCallback(async () => {
    try {
      setLoading(true);
      const [sRes, stRes, cRes] = await Promise.all([
        getAllSalaires(),
        getStats(),
        getChartData(),
      ]);
      setSalaires(sRes.data);
      setStats(stRes.data);
      setChartData(cRes.data);
    } catch (err) {
      toast.error('Erreur de connexion aux services');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const handleSubmit = async (formData) => {
    try {
      if (editData) {
        await updateEmploye(editData.numEmp, formData);
        toast.success('Employé modifié avec succès ✅');
        setEditData(null);
      } else {
        await createEmploye(formData);
        toast.success('Employé ajouté avec succès ✅');
      }
      fetchAll();
    } catch (err) {
      toast.error("Erreur lors de l'opération");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Confirmer la suppression de cet employé ?')) return;
    try {
      await deleteEmploye(id);
      toast.success('Employé supprimé ✅');
      fetchAll();
    } catch (err) {
      toast.error('Erreur lors de la suppression');
    }
  };

  return (
    <div className="app">
      <header className="header">
        <span className="header-icon">👥</span>
        <div>
          <h1>Gestion des Employés</h1>
          <p>Application Microservices — React · Express · MySQL</p>
        </div>
      </header>

      <main className="main-content">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: '#94a3b8' }}>
            <p style={{ fontSize: '2rem' }}>⏳</p>
            <p>Chargement des données...</p>
          </div>
        ) : (
          <>
            <EmployeForm
              onSubmit={handleSubmit}
              editData={editData}
              onCancel={() => setEditData(null)}
            />
            <EmployeTable
              salaires={salaires}
              stats={stats}
              onEdit={setEditData}
              onDelete={handleDelete}
            />
            <SalaireChart chartData={chartData} stats={stats} />
          </>
        )}
      </main>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}
