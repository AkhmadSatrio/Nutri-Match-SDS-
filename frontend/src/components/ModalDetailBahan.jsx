import React from 'react';

export default function ModalDetailBahan({ bahan, onClose }) {
  if (!bahan) return null;

  const handleImageError = (e) => {
    const src = e.target.src;
    if (src.endsWith('.jpg') && !e.target.dataset.triedWebp) {
      e.target.dataset.triedWebp = 'true';
      e.target.src = src.replace(/\.jpg$/i, '.webp');
    } else if (src.endsWith('.webp') && !e.target.dataset.triedJpg) {
      e.target.dataset.triedJpg = 'true';
      e.target.src = src.replace(/\.webp$/i, '.jpg');
    } else {
      e.target.src = 'https://placehold.co/400x300/e2e8f0/475569?text=Bahan+' + bahan.id_bahan;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-xl max-w-lg w-full p-6 shadow-xl my-8">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
          <div>
            <span className="text-xs font-bold text-white bg-slate-900 px-2 py-0.5 rounded">
              Ranking #{bahan.ranking} • {bahan.id_bahan}
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-1.5">
              {bahan.nama_bahan}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 text-sm font-bold px-2.5 py-1 rounded border border-slate-200"
          >
            Tutup ✕
          </button>
        </div>

        {/* Gambar & Info URT / BDD */}
        <div className="flex flex-col sm:flex-row gap-4 items-center mb-5">
          <img
            src={bahan.foto_url}
            alt={bahan.nama_bahan}
            onError={handleImageError}
            className="w-full sm:w-36 h-28 object-cover rounded-lg border border-slate-200 bg-slate-100 shrink-0"
          />
          <div className="w-full space-y-1.5 text-xs text-slate-700">
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Ukuran Rumah Tangga (URT):</span>
              <span className="font-semibold text-slate-900">{bahan.urt} (per 100g)</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Berat Dapat Dimakan (BDD):</span>
              <span className="font-semibold text-slate-900">{bahan.bdd_persen}%</span>
            </div>
            <div className="flex justify-between py-1 border-b border-slate-100">
              <span className="text-slate-500">Kalori Efektif (Setelah BDD):</span>
              <span className="font-semibold text-emerald-700">{bahan.kalori_efektif_bdd} kkal</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-slate-500">Skor Preferensi SAW Tahap 1:</span>
              <span className="font-bold text-slate-900">{bahan.saw_score}</span>
            </div>
          </div>
        </div>

        {/* Tabel Kandungan Gizi Lengkap per 100g */}
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Kandungan Gizi Lengkap (Per 100 Gram Berat Bersih)
        </h4>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-5 text-xs">
          <div className="p-2 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-500 block">Kalori</span>
            <strong className="text-slate-900">{bahan.kalori} kkal</strong>
          </div>
          <div className="p-2 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-500 block">Karbohidrat</span>
            <strong className="text-slate-900">{bahan.karbohidrat} g</strong>
          </div>
          <div className="p-2 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-500 block">Protein</span>
            <strong className="text-slate-900">{bahan.protein} g</strong>
          </div>
          <div className="p-2 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-500 block">Lemak</span>
            <strong className="text-slate-900">{bahan.lemak} g</strong>
          </div>
          <div className="p-2 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-500 block">Vitamin A</span>
            <strong className="text-slate-900">{bahan.vit_a} mcg</strong>
          </div>
          <div className="p-2 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-500 block">Vitamin B</span>
            <strong className="text-slate-900">{bahan.vit_b} mg</strong>
          </div>
          <div className="p-2 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-500 block">Vitamin C</span>
            <strong className="text-slate-900">{bahan.vit_c} mg</strong>
          </div>
          <div className="p-2 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-500 block">Kalsium</span>
            <strong className="text-slate-900">{bahan.kalsium} mg</strong>
          </div>
          <div className="p-2 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-500 block">Fosfor</span>
            <strong className="text-slate-900">{bahan.fosfor} mg</strong>
          </div>
          <div className="p-2 bg-slate-50 rounded border border-slate-200">
            <span className="text-slate-500 block">Zat Besi (Fe)</span>
            <strong className="text-slate-900">{bahan.zat_besi} mg</strong>
          </div>
          <div className="p-2 bg-amber-50 rounded border border-amber-200">
            <span className="text-amber-800 block">Natrium</span>
            <strong className="text-amber-900">{bahan.natrium ?? 20} mg</strong>
          </div>
          <div className="p-2 bg-amber-50 rounded border border-amber-200">
            <span className="text-amber-800 block">Kolesterol</span>
            <strong className="text-amber-900">{bahan.kolesterol ?? 0} mg</strong>
          </div>
        </div>

        {/* Nutrient Synergy Alert */}
        {bahan.synergy_alert && (
          <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-900 leading-relaxed">
            <strong className="block font-bold mb-0.5">⚡ Nutrient Synergy Alert:</strong>
            {bahan.synergy_alert}
          </div>
        )}
      </div>
    </div>
  );
}
