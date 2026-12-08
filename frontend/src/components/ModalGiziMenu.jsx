import React from 'react';

export default function ModalGiziMenu({ menu, dataBiometrik, onClose }) {
  if (!menu) return null;

  const targetKalori = dataBiometrik?.kalori_harian_kkal || 2000;
  const targetKarbo = dataBiometrik?.target_makronutrien?.karbohidrat_gram || 250;
  const targetProtein = dataBiometrik?.target_makronutrien?.protein_gram || 60;
  const targetLemak = dataBiometrik?.target_makronutrien?.lemak_gram || 55;
  const batasKolesterol = dataBiometrik?.target_makronutrien?.batas_kolesterol_mg || 300;
  const batasNatrium = dataBiometrik?.target_makronutrien?.batas_natrium_mg || 2000;

  const persenKalori = Math.min(100, Math.round((menu.kalori_dasar / targetKalori) * 100));
  const persenProtein = Math.min(100, Math.round((menu.protein_dasar / targetProtein) * 100));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 shadow-xl my-8">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
          <div>
            <span className="text-xs font-bold uppercase text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded">
              Informasi Kandungan Gizi Menu
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-1">
              {menu.nama_menu}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 text-sm font-bold px-2.5 py-1 rounded border border-slate-200"
          >
            Tutup ✕
          </button>
        </div>

        {/* Serving Weight & Metode Default */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-xs text-slate-500 block">Serving Weight (Berat Saji)</span>
            <strong className="text-base font-bold text-slate-900">{menu.serving_weight_gram} gram</strong>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-xs text-slate-500 block">Metode Olah Standar</span>
            <strong className="text-base font-bold text-slate-900">{menu.metode_masak_default}</strong>
          </div>
        </div>

        {/* Grid Gizi Lengkap (Termasuk Kolesterol & Natrium) */}
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
          Rincian Gizi Per Porsi Saji ({menu.serving_weight_gram}g)
        </h4>
        <div className="grid grid-cols-3 gap-2.5 mb-5 text-xs">
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-slate-500 block">Total Energi</span>
            <strong className="text-sm font-bold text-slate-900">{menu.kalori_dasar} kkal</strong>
            <span className="text-[11px] text-slate-400 block mt-0.5">({persenKalori}% target harian)</span>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-slate-500 block">Karbohidrat</span>
            <strong className="text-sm font-bold text-slate-900">{menu.karbohidrat_dasar} g</strong>
            <span className="text-[11px] text-slate-400 block mt-0.5">Target: {targetKarbo}g</span>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-slate-500 block">Protein</span>
            <strong className="text-sm font-bold text-emerald-700">{menu.protein_dasar} g</strong>
            <span className="text-[11px] text-slate-400 block mt-0.5">({persenProtein}% target harian)</span>
          </div>
          <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
            <span className="text-slate-500 block">Lemak Total</span>
            <strong className="text-sm font-bold text-slate-900">{menu.lemak_dasar} g</strong>
            <span className="text-[11px] text-slate-400 block mt-0.5">Target: {targetLemak}g</span>
          </div>
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <span className="text-amber-800 block">Kolesterol</span>
            <strong className="text-sm font-bold text-amber-900">{menu.kolesterol_dasar} mg</strong>
            <span className="text-[11px] text-amber-700 block mt-0.5">Batas: {batasKolesterol}mg</span>
          </div>
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <span className="text-amber-800 block">Natrium</span>
            <strong className="text-sm font-bold text-amber-900">{menu.natrium_dasar} mg</strong>
            <span className="text-[11px] text-amber-700 block mt-0.5">Batas: {batasNatrium}mg</span>
          </div>
        </div>

        {/* Faktor Pengali Masak */}
        <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs space-y-1 text-slate-600">
          <div className="flex justify-between">
            <span>Faktor Serapan Minyak Dasar:</span>
            <strong className="text-slate-900">{menu.faktor_serapan_minyak}x</strong>
          </div>
          <div className="flex justify-between">
            <span>Estimasi Retensi Vitamin C:</span>
            <strong className="text-emerald-700">{Math.round((menu.faktor_degradasi_vit || 0.85) * 100)}% Utuh</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
