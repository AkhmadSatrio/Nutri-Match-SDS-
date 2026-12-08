/**
 * Middleware Validasi Request (validateRequest.js)
 * Memvalidasi payload input biometrik pengguna, seleksi bahan, dan parameter lainnya.
 */

/**
 * Validasi array field wajib pada req.body atau fungsi validator custom
 * @param {Array<string>|Function} validator - Daftar nama field atau fungsi validator
 */
const validateRequest = (validator) => {
  return (req, res, next) => {
    // Jika validator adalah array nama-nama key yang wajib ada
    if (Array.isArray(validator)) {
      const missingFields = validator.filter((field) => {
        const val = req.body[field];
        return val === undefined || val === null || val === '';
      });

      if (missingFields.length > 0) {
        return res.status(400).json({
          success: false,
          message: `Validasi gagal: Field berikut wajib diisi: ${missingFields.join(', ')}`,
          missingFields
        });
      }
      return next();
    }

    // Jika validator adalah fungsi custom
    if (typeof validator === 'function') {
      const errorMessage = validator(req);
      if (errorMessage) {
        return res.status(400).json({
          success: false,
          message: typeof errorMessage === 'string' ? errorMessage : 'Format payload request tidak valid.'
        });
      }
      return next();
    }

    next();
  };
};

/**
 * Validasi khusus untuk form data diri / biometrik
 * Field wajib: usia, jenis_kelamin, berat_badan, tinggi_badan, id_kondisi
 */
const validateBiometrik = (req, res, next) => {
  const { usia, jenis_kelamin, berat_badan, tinggi_badan, id_kondisi } = req.body;

  if (
    usia === undefined ||
    jenis_kelamin === undefined ||
    berat_badan === undefined ||
    tinggi_badan === undefined ||
    id_kondisi === undefined
  ) {
    return res.status(400).json({
      success: false,
      message: 'Validasi gagal: usia, jenis_kelamin, berat_badan, tinggi_badan, dan id_kondisi wajib diisi.'
    });
  }

  const numUsia = Number(usia);
  const numBB = Number(berat_badan);
  const numTB = Number(tinggi_badan);
  const numKondisi = Number(id_kondisi);

  if (isNaN(numUsia) || numUsia <= 0 || numUsia > 120) {
    return res.status(400).json({
      success: false,
      message: 'Usia harus berupa angka positif yang valid (1 - 120).'
    });
  }

  const jkClean = String(jenis_kelamin).trim().toLowerCase();
  if (!['wanita', 'pria', 'laki-laki', 'perempuan', 'l', 'p'].includes(jkClean)) {
    return res.status(400).json({
      success: false,
      message: 'Jenis kelamin harus "Wanita" atau "Pria".'
    });
  }

  if (isNaN(numBB) || numBB <= 10 || numBB > 300) {
    return res.status(400).json({
      success: false,
      message: 'Berat badan harus berupa angka valid dalam kg (10 - 300).'
    });
  }

  if (isNaN(numTB) || numTB <= 50 || numTB > 250) {
    return res.status(400).json({
      success: false,
      message: 'Tinggi badan harus berupa angka valid dalam cm (50 - 250).'
    });
  }

  if (isNaN(numKondisi) || numKondisi < 1 || numKondisi > 6) {
    return res.status(400).json({
      success: false,
      message: 'Pilihan kondisi klinis harus berupa id 1 sampai 6.'
    });
  }

  next();
};

/**
 * Validasi khusus untuk rekomendasi menu (Output 3)
 * Mendukung field selected_bahan_ids atau selected_bahan
 */
const validateMenuRequest = (req, res, next) => {
  const { id_kondisi, selected_bahan_ids, selected_bahan } = req.body;
  const listBahan = selected_bahan_ids || selected_bahan;

  if (id_kondisi === undefined || !listBahan) {
    return res.status(400).json({
      success: false,
      message: 'Validasi gagal: id_kondisi dan selected_bahan_ids (atau selected_bahan) wajib dikirimkan.'
    });
  }

  if (!Array.isArray(listBahan) || listBahan.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'selected_bahan_ids harus berupa array berisi minimal 1 kode bahan (misal: ["BM13", "BM25"]).'
    });
  }

  // Standarisasi agar controller selalu menerima selected_bahan_ids
  if (!req.body.selected_bahan_ids && req.body.selected_bahan) {
    req.body.selected_bahan_ids = req.body.selected_bahan;
  }

  next();
};

// Pasang fungsi pada validateRequest untuk fleksibilitas pemanggilan
validateRequest.biometrik = validateBiometrik;
validateRequest.validateBiometrik = validateBiometrik;
validateRequest.seleksiBahan = validateMenuRequest;
validateRequest.validateMenuRequest = validateMenuRequest;

module.exports = validateRequest;
module.exports.validateRequest = validateRequest;
module.exports.validateBiometrik = validateBiometrik;
module.exports.validateMenuRequest = validateMenuRequest;
