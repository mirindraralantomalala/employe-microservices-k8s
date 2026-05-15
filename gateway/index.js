const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const cors = require('cors');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3000;

const EMPLOYE_SERVICE_URL = process.env.EMPLOYE_SERVICE_URL || 'http://employe-service:4001';
const SALAIRE_SERVICE_URL = process.env.SALAIRE_SERVICE_URL || 'http://salaire-service:4002';
const STAT_SERVICE_URL = process.env.STAT_SERVICE_URL || 'http://stat-service:4003';

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(morgan('combined'));

// Proxy routes
app.use('/api/employes', createProxyMiddleware({
  target: EMPLOYE_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: { '^/api/employes': '/employes' },
  on: {
    error: (err, req, res) => {
      res.status(502).json({ error: 'Employe Service unavailable' });
    }
  }
}));

app.use('/api/salaires', createProxyMiddleware({
  target: SALAIRE_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: { '^/api/salaires': '/salaires' },
  on: {
    error: (err, req, res) => {
      res.status(502).json({ error: 'Salaire Service unavailable' });
    }
  }
}));

app.use('/api/stats', createProxyMiddleware({
  target: STAT_SERVICE_URL,
  changeOrigin: true,
  pathRewrite: { '^/api/stats': '/stats' },
  on: {
    error: (err, req, res) => {
      res.status(502).json({ error: 'Stat Service unavailable' });
    }
  }
}));

// app.get('/health', (req, res) => {
//   res.json({ status: 'API Gateway is running', port: PORT });
// });

app.get('/', (req, res ) => {
  res.json(200).send('Gateway is ok');
});

app.listen(PORT, () => {
  console.log(`API Gateway running on port ${PORT}`);
  console.log(`  -> Employe Service: ${EMPLOYE_SERVICE_URL}`);
  console.log(`  -> Salaire Service: ${SALAIRE_SERVICE_URL}`);
  console.log(`  -> Stat Service:    ${STAT_SERVICE_URL}`);
});