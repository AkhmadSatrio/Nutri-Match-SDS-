/**
 * Controller Output 1: Kalkulasi Biometrik, BBI Broca, BMI, Kalori, Air, & Target Gizi
 */
const hitungBiometrik = async (req, res, next) => {
  try {
    const { usia, jenis_kelamin, berat_badan, tinggi_badan, id_kondisi } = req.body;

    const usiaNum = Number(usia);
    const bbNum = Number(berat_badan);
    const tbNum = Number(tinggi_badan);
    const kondisiId = Number(id_kondisi) || 1;
    const isPria = jenis_kelamin.toLowerCase() === 'laki-laki' || jenis_kelamin.toLowerCase() === 'pria' || jenis_kelamin.toLowerCase() === 'l';

    // 1. Berat Badan Ideal (Rumus Broca)
    const pengaliBroca = isPria ? 0.10 : 0.15;
    const bbi = Number(((tbNum - 100) - ((tbNum - 100) * pengaliBroca)).toFixed(1));

    // 2. Indeks Massa Tubuh (BMI)
    const tbMeter = tbNum / 100;
    const bmi = Number((bbNum / (tbMeter * tbMeter)).toFixed(1));
    let statusBmi = 'Normal';
    if (bmi < 18.5) statusBmi = 'Underweight (Kurus)';
    else if (bmi >= 25 && bmi < 30) statusBmi = 'Overweight (Kelebihan Berat Badan)';
    else if (bmi >= 30) statusBmi = 'Obesitas';

    // 3. Basal Metabolic Rate (Mifflin-St Jeor) & Kebutuhan Kalori Harian
    const bmr = isPria
      ? (10 * bbNum) + (6.25 * tbNum) - (5 * usiaNum) + 5
      : (10 * bbNum) + (6.25 * tbNum) - (5 * usiaNum) - 161;

    let kaloriHarian = bmr * 1.375; // Aktivitas ringan-sedang

    // Penyesuaian klinis (defisit ringan untuk Obesitas/Diabetes atau jika Overweight pada Autoimun)
    if (kondisiId === 4 || (bmi >= 25 && (kondisiId === 2 || kondisiId === 6))) {
      kaloriHarian = Math.max(1200, kaloriHarian - 300);
    }
    kaloriHarian = Math.round(kaloriHarian);

    // 4. Kebutuhan Cairan Harian (30 ml x Berat Badan)
    const kebutuhanAirMl = Math.round(bbNum * 30);
    const kebutuhanAirLiter = Number((kebutuhanAirMl / 1000).toFixed(2));

    // 5. Target Makronutrien (Gram)
    let rasioKarbo = 0.55;
    let rasioProtein = 0.20;
    let rasioLemak = 0.25;

    if (kondisiId === 2) { // Diabetes: kurangi karbohidrat
      rasioKarbo = 0.45; rasioProtein = 0.25; rasioLemak = 0.30;
    } else if (kondisiId === 4) { // Obesitas & Kolesterol: rendah lemak
      rasioKarbo = 0.55; rasioProtein = 0.25; rasioLemak = 0.20;
    } else if (kondisiId === 6) { // Autoimun: tinggi protein pemulihan
      rasioKarbo = 0.45; rasioProtein = 0.25; rasioLemak = 0.30;
    }

    const targetMakro = {
      karbohidrat_gram: Math.round((kaloriHarian * rasioKarbo) / 4),
      protein_gram: Math.round((kaloriHarian * rasioProtein) / 4),
      lemak_gram: Math.round((kaloriHarian * rasioLemak) / 9),
      batas_natrium_mg: kondisiId === 3 ? 1500 : 2000,
      batas_kolesterol_mg: kondisiId === 4 ? 200 : 300
    };

    // 6. Target 6 Mikronutrien Spesifik
    const targetMikro = {
      vit_a_mcg: kondisiId === 6 ? 900 : 650,
      vit_b_mg: kondisiId === 5 ? 2.4 : 1.5,
      vit_c_mg: kondisiId === 5 || kondisiId === 6 ? 120 : 90,
      kalsium_mg: kondisiId === 3 ? 1200 : 1000,
      fosfor_mg: 700,
      zat_besi_mg: kondisiId === 5 ? 26 : (isPria ? 11 : 18)
    };

    res.status(200).json({
      success: true,
      data: {
        profil_input: { usia: usiaNum, jenis_kelamin, berat_badan: bbNum, tinggi_badan: tbNum, id_kondisi: kondisiId },
        bbi_kg: bbi,
        bmi,
        status_bmi: statusBmi,
        kalori_harian_kkal: kaloriHarian,
        kebutuhan_air_ml: kebutuhanAirMl,
        kebutuhan_air_liter: kebutuhanAirLiter,
        target_makronutrien: targetMakro,
        target_mikronutrien: targetMikro
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { hitungBiometrik };
