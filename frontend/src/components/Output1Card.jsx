import React from 'react';

const NAMA_KONDISI_MAP = {
  1: 'Normal',
  2: 'Diabetes Melitus',
  3: 'Hipertensi',
  4: 'Obesitas & Kolesterol',
  5: 'Anemia',
  6: 'Autoimun'
};

export default function Output1Card({ dataBiometrik }) {
  if (!dataBiometrik) return null;

  const {
    profil_input,
    bbi_kg,
    bmi,
    status_bmi,
    kalori_harian_kkal,
    kebutuhan_air_ml,
    kebutuhan_air_liter,
    target_makronutrien,
    target_mikronutrien
  } = dataBiometrik;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm mb-6">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4 mb-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
            Output 1 • Kalkulasi Biometrik & Target Harian
          </span>
          <h2 className="text-lg font-bold text-slate-900 mt-1.5">
            Profil Klinis: {NAMA_KONDISI_MAP[profil_input?.id_kondisi] || 'Normal'}
          </h2>
        </div>
        <div className="text-xs text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg font-medium">
          {profil_input?.jenis_kelamin} • {profil_input?.usia} Thn • {profil_input?.berat_badan} kg / {profil_input?.tinggi_badan} cm
        </div>
      </div>

      {/* Ringkasan Utama */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 mb-6">
        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
          <p className="text-xs text-slate-500 font-medium">Berat Badan Ideal (Broca)</p>
          <p className="text-xl font-bold text-slate-900 mt-1">{bbi_kg} kg</p>
        </div>

        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
          <p className="text-xs text-slate-500 font-medium">Indeks Massa Tubuh (IMT)</p>
          <p className="text-xl font-bold text-slate-900 mt-1">{bmi}</p>
          <p className="text-xs font-semibold text-emerald-700 mt-0.5">{status_bmi}</p>
        </div>

        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg">
          <p className="text-xs text-slate-500 font-medium">Target Kalori Harian</p>
          <p className="text-xl font-bold text-slate-900 mt-1">{kalori_harian_kkal} kkal</p>
        </div>

        <div className="p-3.5 bg-sky-50 border border-sky-200 rounded-lg">
          <p className="text-xs text-sky-700 font-medium">Kebutuhan Cairan Harian</p>
          <p className="text-xl font-bold text-sky-900 mt-1">{kebutuhan_air_liter} Liter</p>
          <p className="text-xs text-sky-700 mt-0.5">({kebutuhan_air_ml} ml / hari)</p>
        </div>
      </div>

      {/* Target Makro & Mikro */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="border border-slate-200 rounded-lg p-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Target Makronutrien & Batas Klinis Harian
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 text-center">
            <div className="bg-slate-50 p-2.5 rounded border border-slate-100">
              <p className="text-xs text-slate-500">Karbohidrat</p>
              <p className="text-sm font-bold text-slate-900 mt-0.5">{target_makronutrien?.karbohidrat_gram} g</p>
            </div>
            <div className="bg-slate-50 p-2.5 rounded border border-slate-100">
              <p className="text-xs text-slate-500">Protein</p>
              <p className="text-sm font-bold text-slate-900 mt-0.5">{target_makronutrien?.protein_gram} g</p>
            </div>
            <div className="bg-slate-50 p-2.5 rounded border border-slate-100">
              <p className="text-xs text-slate-500">Lemak</p>
              <p className="text-sm font-bold text-slate-900 mt-0.5">{target_makronutrien?.lemak_gram} g</p>
            </div>
            <div className="bg-amber-50/70 p-2.5 rounded border border-amber-200">
              <p className="text-xs text-amber-800">Maks Natrium</p>
              <p className="text-sm font-bold text-amber-900 mt-0.5">{target_makronutrien?.batas_natrium_mg} mg</p>
            </div>
            <div className="bg-amber-50/70 p-2.5 rounded border border-amber-200">
              <p className="text-xs text-amber-800">Maks Kolesterol</p>
              <p className="text-sm font-bold text-amber-900 mt-0.5">{target_makronutrien?.batas_kolesterol_mg} mg</p>
            </div>
          </div>
        </div>

        <div className="border border-slate-200 rounded-lg p-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Target 6 Mikronutrien Utama
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center">
            <div className="bg-slate-50 p-2 rounded border border-slate-100">
              <p className="text-[11px] text-slate-500">Vit A</p>
              <p className="text-xs font-bold text-slate-900 mt-0.5">{target_mikronutrien?.vit_a_mcg} mcg</p>
            </div>
            <div className="bg-slate-50 p-2 rounded border border-slate-100">
              <p className="text-[11px] text-slate-500">Vit B</p>
              <p className="text-xs font-bold text-slate-900 mt-0.5">{target_mikronutrien?.vit_b_mg} mg</p>
            </div>
            <div className="bg-slate-50 p-2 rounded border border-slate-100">
              <p className="text-[11px] text-slate-500">Vit C</p>
              <p className="text-xs font-bold text-slate-900 mt-0.5">{target_mikronutrien?.vit_c_mg} mg</p>
            </div>
            <div className="bg-slate-50 p-2 rounded border border-slate-100">
              <p className="text-[11px] text-slate-500">Kalsium</p>
              <p className="text-xs font-bold text-slate-900 mt-0.5">{target_mikronutrien?.kalsium_mg} mg</p>
            </div>
            <div className="bg-slate-50 p-2 rounded border border-slate-100">
              <p className="text-[11px] text-slate-500">Fosfor</p>
              <p className="text-xs font-bold text-slate-900 mt-0.5">{target_mikronutrien?.fosfor_mg} mg</p>
            </div>
            <div className="bg-slate-50 p-2 rounded border border-slate-100">
              <p className="text-[11px] text-slate-500">Zat Besi</p>
              <p className="text-xs font-bold text-slate-900 mt-0.5">{target_mikronutrien?.zat_besi_mg} mg</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
