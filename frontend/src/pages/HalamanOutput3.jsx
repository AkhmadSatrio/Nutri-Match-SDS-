import React, { useState } from 'react';
import MenuCard from '../components/MenuCard';
import ModalGiziMenu from '../components/ModalGiziMenu';
import ModalResepScaler from '../components/ModalResepScaler';

export default function HalamanOutput3({
  dataBiometrik,
  dataMenu,
  onBackToOutput2,
  onBackToForm
}) {
  const [menuGiziAktif, setMenuGiziAktif] = useState(null);
  const [menuResepAktif, setMenuResepAktif] = useState(null);

  const daftarMenu = dataMenu?.daftar_menu_rekomendasi || [];
  const kriteriaRoc = dataMenu?.kriteria_roc_saw_tahap2 || [];

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header & Navigasi */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
              Output 3 • Jaccard Similarity + Dynamic ROC + SAW Tahap 2
            </span>
            <h1 className="text-xl font-bold text-slate-900 mt-1.5">
              Menu Rekomendasi Makanan
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToOutput2}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition"
            >
              ← Ubah Pilihan Bahan (Output 2)
            </button>
            <button
              type="button"
              onClick={onBackToForm}
              className="px-3.5 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg transition"
            >
              Data Diri Baru
            </button>
          </div>
        </div>

        {/* Info Transparansi Bobot Dynamic ROC */}
        {kriteriaRoc.length > 0 && (
          <div className="bg-white border border-slate-200 rounded-xl p-4 mb-6 shadow-2xs">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Bobot Prioritas Kriteria Aktif (Dynamic ROC):
            </p>
            <div className="flex flex-wrap gap-2">
              {kriteriaRoc.map((c) => (
                <span
                  key={c.field}
                  className="text-xs bg-slate-100 border border-slate-200 text-slate-800 px-2.5 py-1 rounded-md"
                >
                  <strong>P{c.priority}:</strong> {c.label} ({c.type.toUpperCase()} • W={c.weight})
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Grid Kotak Menu Rekomendasi Makanan */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {daftarMenu.map((menu) => (
            <MenuCard
              key={menu.id_menu}
              menu={menu}
              onOpenGizi={(m) => setMenuGiziAktif(m)}
              onOpenResep={(m) => setMenuResepAktif(m)}
            />
          ))}
        </div>
      </div>

      {/* Modal Kandungan Gizi */}
      <ModalGiziMenu
        menu={menuGiziAktif}
        dataBiometrik={dataBiometrik}
        onClose={() => setMenuGiziAktif(null)}
      />

      {/* Modal Resep (Otak-Atik Gramasi Bahan & Simulator Masak) */}
      <ModalResepScaler
        menu={menuResepAktif}
        onClose={() => setMenuResepAktif(null)}
      />
    </div>
  );
}
