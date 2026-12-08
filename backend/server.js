const express = require('express');
const cors = require('cors');
require('dotenv').config();

const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware CORS - Mengizinkan akses dari frontend Vite (port 5173 / all origin)
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body Parsers untuk JSON & Form-urlencoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Custom HTTP Request Logger Middleware
app.use(logger);

// Root Endpoint
app.get('/', (req, res) => {
  res.json({
    app: 'NUTRI-MATCH API',
    description: 'Sistem Pendukung Keputusan (SPK) Gizi Klinis',
    status: 'Running',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      kondisiKlinis: '/api/kondisi-klinis',
      biometrik: '/api/biometrik (Tahap 2)',
      bahan: '/api/bahan (Tahap 2)',
      menu: '/api/menu (Tahap 2)'
    }
  });
});

// API Routes (/api/...)
app.use('/api', apiRoutes);

// Catch-all 404 Handler untuk rute yang tidak ditemukan
app.use((req, res, next) => {
  const error = new Error(`Endpoint tidak ditemukan: ${req.method} ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

// Centralized Error Handling Middleware
app.use(errorHandler);

// Jalankan Server Express
app.listen(PORT, () => {
  console.log(`[Server] NUTRI-MATCH backend berjalan di http://localhost:${PORT}`);
  console.log(`[Server] Environment: ${process.env.NODE_ENV || 'development'}`);
});

module.exports = app;
