/**
 * Middleware Logger
 * Mencatat log setiap request HTTP masuk, status response, dan durasi eksekusi dalam ms.
 */
const logger = (req, res, next) => {
  const startTime = Date.now();
  const timestamp = new Date().toISOString();

  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const statusCode = res.statusCode;
    
    // Warna kode terminal untuk membedakan status
    let statusColor = '\x1b[32m'; // Hijau (2xx)
    if (statusCode >= 500) {
      statusColor = '\x1b[31m'; // Merah (5xx)
    } else if (statusCode >= 400) {
      statusColor = '\x1b[33m'; // Kuning (4xx)
    } else if (statusCode >= 300) {
      statusColor = '\x1b[36m'; // Cyan (3xx)
    }
    const resetColor = '\x1b[0m';

    console.log(
      `[${timestamp}] [HTTP] ${req.method} ${req.originalUrl} -> ${statusColor}${statusCode}${resetColor} (${duration}ms)`
    );
  });

  next();
};

module.exports = logger;
