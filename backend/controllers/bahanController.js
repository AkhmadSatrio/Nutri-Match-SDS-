const db = require('../config/db');
const { getBahanCriteriaByCondition } = require('../utils/dynamicRoc');
const { calculateSAW } = require('../utils/saw');

/**
 * Memberikan pesan Nutrient Synergy Alert berdasarkan nutrisi menonjol pada bahan
 */
function generateSynergyAlert(bahan) {
  if (bahan.zat_besi >= 2.5) {
    return 'Sinergi Zat Besi: Padukan bahan tinggi Zat Besi ini dengan sumber Vitamin C (Tomat, Brokoli, atau Jambu Biji) untuk meningkatkan absorpsi zat besi hingga 3x lipat.';
  }
  if (bahan.vit_c >= 30) {
    return 'Booster Absorpsi: Kandungan Vitamin C tinggi pada bahan ini sangat efektif membantu penyerapan Zat Besi dari daging, hati, atau sayuran hijau.';
  }
  if (bahan.id_bahan === 'BM25' || bahan.id_bahan === 'BM13') {
    return 'Sinergi Anti-Inflamasi: Kurkumin (Kunyit) dan Omega-3 (Salmon) bekerja optimal meredam inflamasi Autoimun bila dimasak bersama lemak sehat seperti Extra Virgin Olive Oil (BM26).';
  }
  if (bahan.vit_a >= 1000) {
    return 'Sinergi Vitamin Larut Lemak: Vitamin A tinggi pada bahan ini membutuhkan sedikit lemak sehat (seperti Alpukat atau EVOO) agar terserap maksimal di usus.';
  }
  return 'Tips Nutrisi: Olah dengan metode kukus atau rebus singkat untuk menjaga keutuhan mikronutrien dan enzim alami bahan.';
}

/**
 * Controller Output 2: Clinical Hard-Filtering & Perankingan Bahan Makanan (SAW Tahap 1)
 */
const getRekomendasiBahan = async (req, res, next) => {
  try {
    const idKondisi = Number(req.query.id_kondisi || req.body.id_kondisi || 1);

    // 1. Ambil daftar pantangan untuk ditampilkan sebagai informasi transparansi klinis
    const [pantanganRows] = await db.execute(
      `SELECT p.id_bahan, b.nama_bahan, p.alasan_medis
       FROM pantangan_klinis p
       JOIN bahan_makanan b ON p.id_bahan = b.id_bahan
       WHERE p.id_kondisi = ?`,
      [idKondisi]
    );

    // 2. Clinical Hard-Filtering: Ambil bahan makanan yang TIDAK ada di tabel pantangan_klinis untuk id_kondisi tersebut
    const [bahanRows] = await db.execute(
      `SELECT * FROM bahan_makanan
       WHERE id_bahan NOT IN (
         SELECT id_bahan FROM pantangan_klinis WHERE id_kondisi = ?
       )`,
      [idKondisi]
    );

    // 3. Hitung nilai gizi efektif berdasarkan BDD % (Berat Dapat Dimakan) & tambahkan Synergy Alert
    const bahanTerproses = bahanRows.map((b) => {
      const faktorBdd = (Number(b.bdd_persen) || 100) / 100;
      return {
        ...b,
        kalori_efektif_bdd: Number((b.kalori * faktorBdd).toFixed(1)),
        protein_efektif_bdd: Number((b.protein * faktorBdd).toFixed(1)),
        synergy_alert: generateSynergyAlert(b)
      };
    });

    // 4. Ambil kriteria & bobot ROC sesuai kondisi klinis, lalu jalankan SAW Tahap 1
    const criteriaList = getBahanCriteriaByCondition(idKondisi);
    const hasilRankingBahan = calculateSAW(bahanTerproses, criteriaList);

    res.status(200).json({
      success: true,
      data: {
        id_kondisi: idKondisi,
        kriteria_saw_tahap1: criteriaList,
        bahan_tereliminasi_hard_filter: pantanganRows,
        daftar_bahan_ranking: hasilRankingBahan
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getRekomendasiBahan };
