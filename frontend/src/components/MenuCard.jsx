import React from 'react';

export default function MenuCard({ menu, onOpenGizi, onOpenResep }) {
  const handleImageError = (e) => {
    const src = e.target.src;
    if (src.endsWith('.jpg') && !e.target.dataset.triedWebp) {
      e.target.dataset.triedWebp = 'true';
      e.target.src = src.replace(/\.jpg$/i, '.webp');
    } else if (src.endsWith('.webp') && !e.target.dataset.triedJpg) {
      e.target.dataset.triedJpg = 'true';
      e.target.src = src.replace(/\.webp$/i, '.jpg');
    } else {
      e.target.src = 'https://placehold.co/600x400/e2e8f0/475569?text=Menu+' + menu.id_menu;
    }
  };

  return (
    <div className="bg-white border border-slate-300 rounded-xl overflow-hidden shadow-xs flex flex-col justify-between">
      <div>
        {/* Foto Makanan */}
        <div className="relative h-44 bg-slate-100 border-b border-slate-200">
          <img
            src={menu.foto_url}
            alt={menu.nama_menu}
            onError={handleImageError}
            className="w-full h-full object-cover"
          />
          <span className="absolute top-3 left-3 bg-slate-900/90 text-white text-xs font-bold px-2.5 py-1 rounded">
            Ranking #{menu.ranking}
          </span>
          <span className="absolute top-3 right-3 bg-emerald-700 text-white text-xs font-semibold px-2.5 py-1 rounded">
            SAW: {menu.saw_score}
          </span>
        </div>

        {/* Nama Makanan & Ringkasan */}
        <div className="p-4">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-mono">{menu.id_menu} • {menu.metode_masak_default}</span>
            <span>Kecocokan Bahan: <strong>{Math.round((menu.jaccard_score || 0) * 100)}%</strong></span>
          </div>
          <h3 className="text-base font-bold text-slate-900 leading-snug">
            {menu.nama_menu}
          </h3>
          <p className="text-xs text-slate-600 mt-1 line-clamp-2">
            {menu.deskripsi}
          </p>
        </div>
      </div>

      {/* Dua Tombol Utama Sesuai Spesifikasi: Kandungan Gizi & Resep */}
      <div className="p-4 pt-0 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => onOpenGizi(menu)}
          className="py-2 px-3 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 border border-slate-300 rounded-lg transition"
        >
          Kandungan Gizi
        </button>
        <button
          type="button"
          onClick={() => onOpenResep(menu)}
          className="py-2 px-3 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition"
        >
          Resep
        </button>
      </div>
    </div>
  );
}
