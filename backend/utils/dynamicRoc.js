/**
 * Menghitung bobot Rank Order Centroid (ROC)
 * Rumus: W_k = (1 / K) * sum_{i=k}^{K} (1 / i)
 */
function generateRocWeights(totalCriteria) {
  const weights = [];
  for (let k = 1; k <= totalCriteria; k++) {
    let sum = 0;
    for (let i = k; i <= totalCriteria; i++) {
      sum += 1 / i;
    }
    weights.push(Number((sum / totalCriteria).toFixed(4)));
  }
  return weights;
}

/**
 * Konfigurasi Kriteria Dinamis untuk SAW Tahap 1 (Bahan Makanan)
 * Berdasarkan id_kondisi (1: Normal, 2: Diabetes, 3: Hipertensi, 4: Obesitas/Kolesterol, 5: Anemia, 6: Autoimun)
 */
function getBahanCriteriaByCondition(idKondisi) {
  const prioridadMap = {
    1: [ // Normal
      { field: 'protein', type: 'benefit', label: 'Protein' },
      { field: 'vit_c', type: 'benefit', label: 'Vitamin C' },
      { field: 'kalsium', type: 'benefit', label: 'Kalsium' },
      { field: 'zat_besi', type: 'benefit', label: 'Zat Besi' },
      { field: 'lemak', type: 'cost', label: 'Lemak' }
    ],
    2: [ // Diabetes Melitus
      { field: 'karbohidrat', type: 'cost', label: 'Rendah Karbohidrat/Glikemik' },
      { field: 'protein', type: 'benefit', label: 'Protein' },
      { field: 'vit_c', type: 'benefit', label: 'Antioksidan Vit C' },
      { field: 'kalsium', type: 'benefit', label: 'Kalsium' },
      { field: 'kalori', type: 'cost', label: 'Kalori Terkontrol' }
    ],
    3: [ // Hipertensi
      { field: 'natrium', type: 'cost', label: 'Rendah Natrium' },
      { field: 'kalsium', type: 'benefit', label: 'Kalsium Vaskular' },
      { field: 'protein', type: 'benefit', label: 'Protein' },
      { field: 'vit_c', type: 'benefit', label: 'Vitamin C' },
      { field: 'lemak', type: 'cost', label: 'Rendah Lemak' }
    ],
    4: [ // Obesitas & Kolesterol
      { field: 'kolesterol', type: 'cost', label: 'Rendah Kolesterol' },
      { field: 'lemak', type: 'cost', label: 'Rendah Lemak' },
      { field: 'kalori', type: 'cost', label: 'Rendah Kalori' },
      { field: 'protein', type: 'benefit', label: 'Tinggi Protein' },
      { field: 'vit_c', type: 'benefit', label: 'Vitamin C' }
    ],
    5: [ // Anemia
      { field: 'zat_besi', type: 'benefit', label: 'Kepadatan Zat Besi' },
      { field: 'vit_c', type: 'benefit', label: 'Vitamin C (Absorpsi Fe)' },
      { field: 'protein', type: 'benefit', label: 'Protein Pembentuk Hb' },
      { field: 'vit_b', type: 'benefit', label: 'Vitamin B Kompleks' },
      { field: 'vit_a', type: 'benefit', label: 'Vitamin A' }
    ],
    6: [ // Autoimun
      { field: 'vit_c', type: 'benefit', label: 'Anti-Inflamasi & Vit C' },
      { field: 'vit_a', type: 'benefit', label: 'Imunomodulator Vit A' },
      { field: 'protein', type: 'benefit', label: 'Protein Pemulihan Jaringan' },
      { field: 'zat_besi', type: 'benefit', label: 'Mikronutrien Zat Besi' },
      { field: 'natrium', type: 'cost', label: 'Rendah Natrium/Aditif' }
    ]
  };

  const selectedCriteria = prioridadMap[idKondisi] || prioridadMap[1];
  const rocWeights = generateRocWeights(selectedCriteria.length);

  return selectedCriteria.map((crit, index) => ({
    ...crit,
    priority: index + 1,
    weight: rocWeights[index]
  }));
}

/**
 * Konfigurasi Kriteria Dinamis untuk SAW Tahap 2 (Menu Masakan)
 */
function getMenuCriteriaByCondition(idKondisi) {
  const menuPriorityMap = {
    1: [ // Normal
      { field: 'jaccard_score', type: 'benefit', label: 'Kecocokan Bahan Pilihan' },
      { field: 'protein_dasar', type: 'benefit', label: 'Kandungan Protein' },
      { field: 'faktor_degradasi_vit', type: 'benefit', label: 'Retensi Vitamin Masak' },
      { field: 'lemak_dasar', type: 'cost', label: 'Kandungan Lemak' },
      { field: 'faktor_serapan_minyak', type: 'cost', label: 'Faktor Serapan Minyak' }
    ],
    2: [ // Diabetes Melitus
      { field: 'karbohidrat_dasar', type: 'cost', label: 'Kontrol Karbohidrat' },
      { field: 'jaccard_score', type: 'benefit', label: 'Kecocokan Bahan Pilihan' },
      { field: 'protein_dasar', type: 'benefit', label: 'Kandungan Protein' },
      { field: 'kalori_dasar', type: 'cost', label: 'Kontrol Kalori' },
      { field: 'faktor_serapan_minyak', type: 'cost', label: 'Rendah Minyak' }
    ],
    3: [ // Hipertensi
      { field: 'natrium_dasar', type: 'cost', label: 'Rendah Natrium' },
      { field: 'jaccard_score', type: 'benefit', label: 'Kecocokan Bahan Pilihan' },
      { field: 'faktor_serapan_minyak', type: 'cost', label: 'Metode Masak Non-Goreng' },
      { field: 'lemak_dasar', type: 'cost', label: 'Rendah Lemak' },
      { field: 'protein_dasar', type: 'benefit', label: 'Kandungan Protein' }
    ],
    4: [ // Obesitas & Kolesterol
      { field: 'kolesterol_dasar', type: 'cost', label: 'Rendah Kolesterol' },
      { field: 'lemak_dasar', type: 'cost', label: 'Rendah Lemak' },
      { field: 'faktor_serapan_minyak', type: 'cost', label: 'Minim Serapan Minyak' },
      { field: 'kalori_dasar', type: 'cost', label: 'Defisit Kalori' },
      { field: 'jaccard_score', type: 'benefit', label: 'Kecocokan Bahan Pilihan' }
    ],
    5: [ // Anemia
      { field: 'jaccard_score', type: 'benefit', label: 'Kecocokan Bahan Kaya Besi' },
      { field: 'protein_dasar', type: 'benefit', label: 'Tinggi Protein' },
      { field: 'faktor_degradasi_vit', type: 'benefit', label: 'Keutuhan Vitamin C' },
      { field: 'kalori_dasar', type: 'benefit', label: 'Kecukupan Energi' },
      { field: 'faktor_serapan_minyak', type: 'cost', label: 'Metode Masak Sehat' }
    ],
    6: [ // Autoimun
      { field: 'faktor_serapan_minyak', type: 'cost', label: 'Metode Masak Anti-Inflamasi (Non-Goreng)' },
      { field: 'faktor_degradasi_vit', type: 'benefit', label: 'Keutuhan Antioksidan Vitamin' },
      { field: 'jaccard_score', type: 'benefit', label: 'Kecocokan Bahan Anti-Inflamasi' },
      { field: 'protein_dasar', type: 'benefit', label: 'Protein Pemulihan' },
      { field: 'natrium_dasar', type: 'cost', label: 'Rendah Natrium' }
    ]
  };

  const selectedCriteria = menuPriorityMap[idKondisi] || menuPriorityMap[1];
  const rocWeights = generateRocWeights(selectedCriteria.length);

  return selectedCriteria.map((crit, index) => ({
    ...crit,
    priority: index + 1,
    weight: rocWeights[index]
  }));
}

module.exports = {
  generateRocWeights,
  getBahanCriteriaByCondition,
  getMenuCriteriaByCondition
};
