CREATE DATABASE IF NOT EXISTS employe_db;
USE employe_db;

CREATE TABLE IF NOT EXISTS employes (
  numEmp INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  nombreJours INT NOT NULL,
  tauxJournalier DECIMAL(10,2) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO employes (nom, nombreJours, tauxJournalier) VALUES
('Alice Martin', 22, 5000.00),
('Bob Dupont', 18, 4500.00),
('Claire Leclerc', 25, 6000.00);
