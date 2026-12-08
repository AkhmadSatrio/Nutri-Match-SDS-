const mysql = require('mysql2/promise');
require('dotenv').config();

// Konfigurasi koneksi pool mysql2/promise ke XAMPP MySQL
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD !== undefined ? process.env.DB_PASSWORD : '',
  database: process.env.DB_NAME || 'db_nutrimatch',
  port: Number(process.env.DB_PORT) || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  timezone: '+07:00'
});

// Pengecekan koneksi awal ke database
(async () => {
  try {
    const connection = await pool.getConnection();
    console.log(`[Database] Terhubung ke MySQL XAMPP: ${process.env.DB_NAME || 'db_nutrimatch'} di ${process.env.DB_HOST || 'localhost'}:${process.env.DB_PORT || 3306}`);
    connection.release();
  } catch (err) {
    console.warn(`[Database] Peringatan: Tidak dapat terhubung ke MySQL. Pastikan MySQL di XAMPP sudah berjalan dan database 'db_nutrimatch' sudah diimpor. Pesan error: ${err.message}`);
  }
})();

module.exports = pool;
