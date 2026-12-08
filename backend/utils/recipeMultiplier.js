/**
 * Konfigurasi pengali berdasarkan metode memasak (Cooking Method Multiplier)
 */
const COOKING_METHOD_FACTORS = {
  'Mentah/Segar': { oilFactor: 1.0, vitRetention: 1.0, label: 'Mentah / Segar (Tanpa Pemanasan)' },
  'Rebus/Kukus': { oilFactor: 1.0, vitRetention: 0.85, label: 'Rebus / Kukus (Bebas Minyak)' },
  'Panggang': { oilFactor: 1.1, vitRetention: 0.75, label: 'Panggang / Bakar (Minim Minyak)' },
  'Tumis': { oilFactor: 1.25, vitRetention: 0.70, label: 'Tumis (Sedikit Minyak)' },
  'Goreng': { oilFactor: 1.65, vitRetention: 0.45, label: 'Goreng / Deep Fry (Serapan Minyak Tinggi)' }
};

/**
 * Menghitung proporsi bahan, bumbu, dan gizi secara dinamis (Dynamic Recipe Scaler & Cooking Multiplier)
 */
function simulateRecipeScaling({
  menu,
  komposisiBahan,
  gramBahanUtamaBaru,
  metodeMasakPilihan
}) {
  // 1. Cari bahan utama sebagai patokan rasio skala
  const bahanUtama = komposisiBahan.find((b) => Boolean(b.is_bahan_utama)) || komposisiBahan[0];
  const standarGramUtama = bahanUtama ? Number(bahanUtama.takaran_standar_gram) : 100;
  const inputGram = Number(gramBahanUtamaBaru) > 0 ? Number(gramBahanUtamaBaru) : standarGramUtama;

  // Rasio Skala Linier
  const scaleRatio = Number((inputGram / standarGramUtama).toFixed(4));

  // 2. Skala seluruh bahan dan bumbu di dalam resep
  const komposisiTerskala = komposisiBahan.map((item) => {
    const gramBaru = Number((Number(item.takaran_standar_gram) * scaleRatio).toFixed(1));
    return {
      ...item,
      takaran_hasil_skala_gram: gramBaru
    };
  });

  // 3. Tentukan faktor metode masak (Cooking Multiplier)
  const methodConfig = COOKING_METHOD_FACTORS[metodeMasakPilihan] || {
    oilFactor: Number(menu.faktor_serapan_minyak) || 1.0,
    vitRetention: Number(menu.faktor_degradasi_vit) || 0.85,
    label: metodeMasakPilihan || menu.metode_masak_default
  };

  // Rasio perubahan serapan minyak terhadap metode masak default menu
  const baseOilFactor = Number(menu.faktor_serapan_minyak) || 1.0;
  const relativeOilMultiplier = methodConfig.oilFactor / baseOilFactor;

  // 4. Hitung gizi akhir setelah diskalakan dan dikalikan metode masak
  const lemakAkhir = Number((Number(menu.lemak_dasar) * scaleRatio * relativeOilMultiplier).toFixed(1));
  const selisihLemakGram = lemakAkhir - (Number(menu.lemak_dasar) * scaleRatio);
  const tambahanKaloriMinyak = Math.max(0, selisihLemakGram * 9); // 1g lemak = 9 kkal

  const kaloriAkhir = Number(((Number(menu.kalori_dasar) * scaleRatio) + tambahanKaloriMinyak).toFixed(1));
  const karbohidratAkhir = Number((Number(menu.karbohidrat_dasar) * scaleRatio).toFixed(1));
  const proteinAkhir = Number((Number(menu.protein_dasar) * scaleRatio).toFixed(1));
  const kolesterolAkhir = Number((Number(menu.kolesterol_dasar) * scaleRatio).toFixed(1));
  const natriumAkhir = Number((Number(menu.natrium_dasar) * scaleRatio).toFixed(1));
  const servingWeightAkhir = Number((Number(menu.serving_weight_gram) * scaleRatio).toFixed(1));

  return {
    id_menu: menu.id_menu,
    nama_menu: menu.nama_menu,
    bahan_utama_acuan: bahanUtama ? bahanUtama.nama_bahan : 'Bahan Utama',
    takaran_standar_utama_gram: standarGramUtama,
    takaran_input_utama_gram: inputGram,
    rasio_skala: scaleRatio,
    metode_masak_aktif: methodConfig.label,
    faktor_serapan_minyak_aktif: methodConfig.oilFactor,
    retensi_vitamin_persen: Math.round(methodConfig.vitRetention * 100),
    peringatan_klinis_masak:
      methodConfig.oilFactor >= 1.5
        ? 'Peringatan: Metode menggoreng meningkatkan lemak jenuh secara drastis dan merusak hingga 55% Vitamin C.'
        : null,
    gizi_hasil_simulasi: {
      serving_weight_gram: servingWeightAkhir,
      kalori: kaloriAkhir,
      karbohidrat: karbohidratAkhir,
      protein: proteinAkhir,
      lemak: lemakAkhir,
      kolesterol: kolesterolAkhir,
      natrium: natriumAkhir
    },
    komposisi_bahan_terskala: komposisiTerskala
  };
}

module.exports = {
  COOKING_METHOD_FACTORS,
  simulateRecipeScaling
};
