const db = require('../config/db');
const { calculateJaccardSimilarity } = require('../utils/jaccard');
const { getMenuCriteriaByCondition } = require('../utils/dynamicRoc');
const { calculateSAW } = require('../utils/saw');
const { simulateRecipeScaling, COOKING_METHOD_FACTORS } = require('../utils/recipeMultiplier');

/**
 * Controller Output 3: Rekomendasi Menu (Jaccard Similarity + Dynamic ROC + SAW Tahap 2)
 */
const getRekomendasiMenu = async (req, res, next) => {
  try {
    const { id_kondisi, selected_bahan_ids, selected_bahan } = req.body;
    const idKondisi = Number(id_kondisi) || 1;
    const rawIds = selected_bahan_ids || selected_bahan;
    const userBahanIds = Array.isArray(rawIds) ? rawIds : [];

    // 1. Ambil bahan pantangan untuk kondisi klinis ini (agar menu yang mengandung bahan pantangan ikut terfilter)
    const [pantanganRows] = await db.execute(
      `SELECT id_bahan FROM pantangan_klinis WHERE id_kondisi = ?`,
      [idKondisi]
    );
    const bannedBahanSet = new Set(pantanganRows.map((r) => r.id_bahan));

    // 2. Ambil semua menu makanan jadi beserta metadata resepnya (Skema V3: menu_makanan JOIN resep)
    const [menuRows] = await db.execute(
      `SELECT
         m.id_menu,
         m.nama_menu,
         m.deskripsi,
         m.serving_weight_gram,
         m.kalori_total AS kalori_dasar,
         m.karbohidrat_total AS karbohidrat_dasar,
         m.protein_total AS protein_dasar,
         m.lemak_total AS lemak_dasar,
         m.kolesterol_total AS kolesterol_dasar,
         m.natrium_total AS natrium_dasar,
         m.foto_url,
         r.id_resep,
         r.metode_masak_default,
         r.faktor_serapan_minyak,
         r.faktor_degradasi_vit,
         r.langkah_pembuatan
       FROM menu_makanan m
       INNER JOIN resep r ON m.id_menu = r.id_menu`
    );

    // 3. Ambil semua relasi bahan untuk setiap resep (Skema V3: FK mengarah ke id_resep)
    const [relasiRows] = await db.execute(
      `SELECT
         rbr.id_relasi,
         rbr.id_resep,
         rsp.id_menu,
         rbr.id_bahan,
         rbr.takaran_standar_gram,
         rbr.is_bahan_utama,
         rbr.keterangan_bumbu,
         b.nama_bahan,
         b.urt,
         b.kalori AS kalori_per_100g,
         b.foto_url AS foto_bahan
       FROM resep_bahan_relasi rbr
       INNER JOIN resep rsp ON rbr.id_resep = rsp.id_resep
       INNER JOIN bahan_makanan b ON rbr.id_bahan = b.id_bahan
       ORDER BY rbr.is_bahan_utama DESC, rbr.id_relasi ASC`
    );

    // Kelompokkan komposisi bahan per id_resep
    const relasiByResep = {};
    relasiRows.forEach((row) => {
      if (!relasiByResep[row.id_resep]) relasiByResep[row.id_resep] = [];
      relasiByResep[row.id_resep].push(row);
    });

    // 4. Filter menu yang bebas bahan pantangan & hitung Jaccard Similarity
    const kandidatMenu = [];
    menuRows.forEach((menu) => {
      const komposisi = relasiByResep[menu.id_resep] || [];
      const recipeBahanIds = komposisi.map((k) => k.id_bahan);

      // Cek apakah menu ini mengandung bahan pantangan klinis
      const mengandungPantangan = recipeBahanIds.some((id) => bannedBahanSet.has(id));
      if (mengandungPantangan) return;

      const jaccard = calculateJaccardSimilarity(userBahanIds, recipeBahanIds);

      kandidatMenu.push({
        ...menu,
        jaccard_score: jaccard.score,
        jaccard_matched_count: jaccard.matchedCount,
        jaccard_matched_ids: jaccard.matchedIds,
        komposisi_bahan: komposisi
      });
    });

    // 5. Ambil bobot kriteria Dynamic ROC & jalankan SAW Tahap 2
    const criteriaMenu = getMenuCriteriaByCondition(idKondisi);
    const hasilRankingMenu = calculateSAW(kandidatMenu, criteriaMenu);

    res.status(200).json({
      success: true,
      data: {
        id_kondisi: idKondisi,
        selected_bahan_ids: userBahanIds,
        kriteria_roc_saw_tahap2: criteriaMenu,
        opsi_metode_masak: Object.keys(COOKING_METHOD_FACTORS),
        daftar_menu_rekomendasi: hasilRankingMenu
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Controller Simulator Dapur: Otak-Atik Gramasi Bahan Utama (Dynamic Recipe Scaler) & Metode Masak
 */
const simulasiResep = async (req, res, next) => {
  try {
    const { id_menu, gram_bahan_utama, metode_masak } = req.body;

    const [menuRows] = await db.execute(
      `SELECT
         m.id_menu,
         m.nama_menu,
         m.deskripsi,
         m.serving_weight_gram,
         m.kalori_total AS kalori_dasar,
         m.karbohidrat_total AS karbohidrat_dasar,
         m.protein_total AS protein_dasar,
         m.lemak_total AS lemak_dasar,
         m.kolesterol_total AS kolesterol_dasar,
         m.natrium_total AS natrium_dasar,
         m.foto_url,
         r.id_resep,
         r.metode_masak_default,
         r.faktor_serapan_minyak,
         r.faktor_degradasi_vit,
         r.langkah_pembuatan
       FROM menu_makanan m
       INNER JOIN resep r ON m.id_menu = r.id_menu
       WHERE m.id_menu = ?`,
      [id_menu]
    );

    if (menuRows.length === 0) {
      return res.status(404).json({ success: false, message: 'Menu tidak ditemukan.' });
    }

    const menuData = menuRows[0];

    const [komposisiRows] = await db.execute(
      `SELECT rbr.*, b.nama_bahan, b.urt
       FROM resep_bahan_relasi rbr
       INNER JOIN bahan_makanan b ON rbr.id_bahan = b.id_bahan
       WHERE rbr.id_resep = ?
       ORDER BY rbr.is_bahan_utama DESC, rbr.id_relasi ASC`,
      [menuData.id_resep]
    );

    const hasilSimulasi = simulateRecipeScaling({
      menu: menuData,
      komposisiBahan: komposisiRows,
      gramBahanUtamaBaru: gram_bahan_utama,
      metodeMasakPilihan: metode_masak
    });

    res.status(200).json({
      success: true,
      data: hasilSimulasi
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRekomendasiMenu,
  simulasiResep
};
