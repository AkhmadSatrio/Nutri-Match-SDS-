/**
 * Algoritma Simple Additive Weighting (SAW)
 * Mendukung atribut Benefit dan Cost dengan penanganan nilai 0 (smoothing epsilon)
 */
function calculateSAW(items, criteriaList) {
  if (!items || items.length === 0) return [];

  const EPSILON = 0.01; // Mencegah pembagian dengan angka nol
  const stats = {};

  // 1. Cari nilai Max dan Min untuk setiap kriteria
  criteriaList.forEach((crit) => {
    const values = items.map((item) => {
      const val = Number(item[crit.field]);
      return isNaN(val) || val <= 0 ? EPSILON : val;
    });
    stats[crit.field] = {
      max: Math.max(...values),
      min: Math.min(...values)
    };
  });

  // 2. Normalisasi matriks dan hitung skor preferensi (V_i)
  const rankedItems = items.map((item) => {
    let totalScore = 0;
    const detailNormalisasi = {};

    criteriaList.forEach((crit) => {
      const rawVal = Number(item[crit.field]);
      const safeVal = isNaN(rawVal) || rawVal <= 0 ? EPSILON : rawVal;
      const { max, min } = stats[crit.field];

      let normalized = 0;
      if (crit.type === 'benefit') {
        normalized = max === 0 ? 0 : safeVal / max;
      } else {
        normalized = safeVal === 0 ? 0 : min / safeVal;
      }

      const weightedScore = normalized * crit.weight;
      totalScore += weightedScore;

      detailNormalisasi[crit.field] = {
        label: crit.label,
        type: crit.type,
        raw: Number(item[crit.field] || 0),
        normalized: Number(normalized.toFixed(4)),
        weight: crit.weight,
        weightedScore: Number(weightedScore.toFixed(4))
      };
    });

    return {
      ...item,
      saw_score: Number(totalScore.toFixed(4)),
      saw_detail: detailNormalisasi
    };
  });

  // 3. Urutkan dari skor tertinggi ke terendah dan berikan nomor ranking
  rankedItems.sort((a, b) => b.saw_score - a.saw_score);

  return rankedItems.map((item, idx) => ({
    ...item,
    ranking: idx + 1
  }));
}

module.exports = { calculateSAW };
