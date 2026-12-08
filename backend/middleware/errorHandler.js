/**
 * Global Error Handler Middleware
 * Menangani error tersentralisasi agar server tidak crash dan mengirimkan respons JSON yang seragam.
 */
const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || (res.statusCode !== 200 ? res.statusCode : 500);
  const isDevelopment = process.env.NODE_ENV === 'development';

  console.error(`[Error Handler] ${req.method} ${req.originalUrl} | Error: ${err.message}`);
  if (err.stack && isDevelopment) {
    console.error(err.stack);
  }

  res.status(statusCode).json({
    success: false,
    message: err.message || 'Terjadi kesalahan internal pada server.',
    ...(isDevelopment && { stack: err.stack })
  });
};

module.exports = errorHandler;
