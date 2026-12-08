/**
 * Menghitung Jaccard Similarity antara bahan yang dipilih user dan bahan di dalam resep
 * Rumus: J(A, B) = |A irisan B| / |A gabungan B|
 */
function calculateJaccardSimilarity(userBahanIds = [], recipeBahanIds = []) {
  if (!Array.isArray(userBahanIds) || !Array.isArray(recipeBahanIds)) {
    return { score: 0, matchedCount: 0, matchedIds: [] };
  }

  const setA = new Set(userBahanIds);
  const setB = new Set(recipeBahanIds);

  if (setA.size === 0 && setB.size === 0) {
    return { score: 0, matchedCount: 0, matchedIds: [] };
  }

  const matchedIds = [...setA].filter((id) => setB.has(id));
  const unionSize = new Set([...setA, ...setB]).size;

  const score = unionSize === 0 ? 0 : matchedIds.length / unionSize;

  return {
    score: Number(score.toFixed(4)),
    matchedCount: matchedIds.length,
    matchedIds
  };
}

module.exports = { calculateJaccardSimilarity };
