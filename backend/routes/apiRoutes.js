const express = require('express');
const router = express.Router();
const db = require('../config/db');

const { hitungBiometrik } = require('../controllers/biometrikController');
const { getRekomendasiBahan } = require('../controllers/bahanController');
const { getRekomendasiMenu, simulasiResep } = require('../controllers/menuController');
const { validateBiometrik, validateMenuRequest } = require('../middleware/validateRequest');

// Endpoint Health Check
router.get('/health', async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT 1 AS status');
    res.json({
      success: true,
      message: 'NUTRI-MATCH API Backend aktif dan terhubung ke database.',
      dbStatus: rows && rows.length > 0 ? 'connected' : 'unknown',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      message: 'Koneksi ke database gagal.',
      error: error.message
    });
  }
});

// Endpoint Daftar Kondisi Klinis (Untuk inisialisasi dropdown/pilihan di FormBiometrik)
router.get('/kondisi-klinis', async (req, res, next) => {
  try {
    const [rows] = await db.query('SELECT * FROM kondisi_klinis ORDER BY id_kondisi ASC');
    res.json({
      success: true,
      data: rows
    });
  } catch (error) {
    next(error);
  }
});

// Endpoint Output 1: Kalkulasi Biometrik & Target Gizi
router.post('/biometrik', validateBiometrik, hitungBiometrik);

// Endpoint Output 2: Hard-Filtering & Ranking Bahan Makanan (SAW Tahap 1)
router.get('/bahan', getRekomendasiBahan);
router.post('/bahan', getRekomendasiBahan);

// Endpoint Output 3: Rekomendasi Menu (Jaccard + Dynamic ROC + SAW Tahap 2)
router.post('/menu/rekomendasi', validateMenuRequest, getRekomendasiMenu);

// Endpoint Simulator Resep: Dynamic Recipe Scaler & Cooking Multiplier
router.post('/menu/simulasi', simulasiResep);

module.exports = router;
