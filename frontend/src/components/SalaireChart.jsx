import React, { useState } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer
} from 'recharts';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];

const formatTooltip = (value) => `${Number(value).toLocaleString('fr-MG')} Ar`;

export default function SalaireChart({ chartData, stats }) {
  const [chartType, setChartType] = useState('bar');

  if (!chartData || chartData.length === 0) return null;

  const summaryData = stats ? [
    { name: 'Total', value: Number(stats.salaireTotal) },
    { name: 'Min', value: Number(stats.salaireMin) },
    { name: 'Max', value: Number(stats.salaireMax) },
    { name: 'Moyen', value: Number(stats.salaireMoyen) },
  ] : [];

  return (
    <div className="chart-card">
      <div className="chart-header">
        <h2>📈 Visualisation des Salaires</h2>
        <div className="chart-toggle">
          <button
            className={`toggle-btn ${chartType === 'bar' ? 'active' : ''}`}
            onClick={() => setChartType('bar')}
          >
            📊 Histogramme
          </button>
          <button
            className={`toggle-btn ${chartType === 'pie' ? 'active' : ''}`}
            onClick={() => setChartType('pie')}
          >
            🥧 Camembert
          </button>
        </div>
      </div>

      {chartType === 'bar' ? (
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={chartData} margin={{ top: 10, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="nom" tick={{ fontSize: 12 }} />
            <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
            <Tooltip formatter={formatTooltip} />
            <Legend />
            <Bar dataKey="salaire" name="Salaire (Ar)" radius={[6, 6, 0, 0]}>
              {chartData.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      ) : (
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="salaire"
              nameKey="nom"
              cx="50%"
              cy="50%"
              outerRadius={120}
              label={({ nom, percent }) => `${nom} (${(percent * 100).toFixed(0)}%)`}
            >
              {chartData.map((_, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={formatTooltip} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}

      {summaryData.length > 0 && (
        <div className="chart-summary">
          <h3>Récapitulatif</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={summaryData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" />
              <YAxis tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
              <Tooltip formatter={formatTooltip} />
              <Bar dataKey="value" name="Montant (Ar)" fill="#6366f1" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
