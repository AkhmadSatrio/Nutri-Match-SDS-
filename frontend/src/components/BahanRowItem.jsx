import React from 'react';

export default function BahanRowItem({
  bahan,
  isSelected,
  onToggleSelect,
  onOpenDetail
}) {
  const handleImageError = (e) => {
    const src = e.target.src;
    if (src.endsWith('.jpg') && !e.target.dataset.triedWebp) {
      e.target.dataset.triedWebp = 'true';
      e.target.src = src.replace(/\.jpg$/i, '.webp');
    } else if (src.endsWith('.webp') && !e.target.dataset.triedJpg) {
      e.target.dataset.triedJpg = 'true';
      e.target.src = src.replace(/\.webp$/i, '.jpg');
    } else {
      e.target.src = 'https://placehold.co/96x96/e2e8f0/475569?text=' + bahan.id_bahan;
    }
  };

  return (
    <div
      className={`flex items-center justify-between gap-3 p-3.5 rounded-lg border transition ${
        isSelected
          ? 'border-emerald-600 bg-emerald-50/40 shadow-xs'
          : 'border-slate-300 bg-white hover:border-slate-400'
      }`}
    >
      {/* Sisi Kiri: Checkbox, Ranking, Foto Bahan, dan Nama Bahan Makanan */}
      <div className="flex items-center gap-3.5 min-w-0">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(bahan.id_bahan)}
          className="w-4 h-4 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500 cursor-pointer"
        />

        <span className="inline-flex items-center justify-center px-2.5 py-1 text-xs font-bold rounded bg-slate-900 text-white shrink-0">
          #{bahan.ranking}
        </span>

        <img
          src={bahan.foto_url}
          alt={bahan.nama_bahan}
          onError={handleImageError}
          className="w-12 h-12 rounded-lg object-cover border border-slate-200 bg-slate-100 shrink-0"
        />

        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-slate-900 text-sm sm:text-base truncate">
              {bahan.nama_bahan}
            </span>
            <span className="text-xs text-slate-500 font-mono">
              ({bahan.id_bahan})
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Takaran URT: <strong className="text-slate-700">{bahan.urt}</strong> • Skor SAW: <strong className="text-emerald-700">{bahan.saw_score}</strong>
          </p>
        </div>
      </div>

      {/* Sisi Kanan: Tombol Detail */}
      <button
        type="button"
        onClick={() => onOpenDetail(bahan)}
        className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition shrink-0"
      >
        Detail
      </button>
    </div>
  );
}
