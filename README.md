# 🏢 Application Gestion des Employés — Architecture Microservices

> Stack : **React JS** · **Express JS** · **MySQL** · **Docker**

---

## 📐 Architecture

```
React (port 80)
     ↓
API Gateway (port 3000)
     ↓
┌────────────────┬──────────────────┬──────────────────┐
│ employe-service│  salaire-service │   stat-service   │
│   (port 3001)  │   (port 3002)    │   (port 3003)    │
└────────────────┴──────────────────┴──────────────────┘
                         ↓
                      MySQL (port 3306)
```

---

## 🚀 Démarrage rapide (avec Docker)

### Prérequis
- [Docker](https://www.docker.com/)
- [Docker Compose](https://docs.docker.com/compose/)

### Lancer l'application

```bash
# Cloner / extraire le projet
cd projet-employe

# Lancer tous les services
docker-compose up --build

# Accéder à l'application
http://localhost
```

### Arrêter l'application

```bash
docker-compose down
```

---

## 🛠️ Démarrage sans Docker (développement local)

### 1. MySQL
Créer la base de données en exécutant `init.sql` :
```bash
mysql -u root -p < init.sql
```

### 2. Services Backend

```bash
# Service Employé
cd services/employe-service
npm install
DB_HOST=localhost DB_USER=root DB_PASSWORD=root1234 npm start

# Service Salaire
cd services/salaire-service
npm install
DB_HOST=localhost DB_USER=root DB_PASSWORD=root1234 npm start

# Service Statistique
cd services/stat-service
npm install
DB_HOST=localhost DB_USER=root DB_PASSWORD=root1234 npm start

# API Gateway
cd gateway
npm install
npm start
```

### 3. Frontend React

```bash
cd frontend
npm install
REACT_APP_API_URL=http://localhost:3000/api npm start
```

---

## 📡 API Endpoints

### Via Gateway (port 3000)

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | /api/employes | Liste tous les employés |
| POST | /api/employes | Créer un employé |
| PUT | /api/employes/:id | Modifier un employé |
| DELETE | /api/employes/:id | Supprimer un employé |
| GET | /api/salaires | Salaires calculés |
| GET | /api/stats | Statistiques globales |
| GET | /api/stats/chart | Données pour graphique |

---

## 🗂️ Structure du projet

```
projet-employe/
├── docker-compose.yml
├── init.sql
├── gateway/
│   ├── index.js
│   ├── package.json
│   └── Dockerfile
├── services/
│   ├── employe-service/   (CRUD employés)
│   ├── salaire-service/   (Calcul salaires)
│   └── stat-service/      (Statistiques)
└── frontend/              (React JS)
    ├── src/
    │   ├── App.jsx
    │   ├── components/
    │   │   ├── EmployeForm.jsx
    │   │   ├── EmployeTable.jsx
    │   │   └── SalaireChart.jsx
    │   └── services/api.js
    └── Dockerfile
```

---

## 🧮 Formule de calcul

```
Salaire = Nombre de Jours × Taux Journalier
```

---

## 📊 Fonctionnalités

- ✅ Ajouter / Modifier / Supprimer un employé
- ✅ Tableau avec salaires calculés automatiquement
- ✅ Affichage : salaire total, min, max, moyen
- ✅ Graphique histogramme ou camembert interactif
- ✅ Architecture microservices complète
- ✅ Docker Compose pour déploiement facile
