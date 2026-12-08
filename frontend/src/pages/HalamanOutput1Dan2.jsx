import React, { useState } from 'react';
import Output1Card from '../components/Output1Card';
import BahanRowItem from '../components/BahanRowItem';
import ModalDetailBahan from '../components/ModalDetailBahan';

export default function HalamanOutput1Dan2({
  dataBiometrik,
  dataBahan,
  selectedBahanIds,
  onToggleBahan,
  onBackToForm,
  onProceedToMenu,
  isLoadingMenu
}) {
  const [detailBahanAktif, setDetailBahanAktif] = useState(null);

  const daftarBahan = dataBahan?.daftar_bahan_ranking || [];
  const bahanPantangan = dataBahan?.bahan_tereliminasi_hard_filter || [];

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Bar Navigasi Atas dengan Tombol Kembali di Ujung */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl font-bold text-slate-900">
              NUTRI-MATCH • Hasil Analisis & Seleksi Bahan Pangan
            </h1>
            <p className="text-xs text-slate-500">
              Tahap 1 (Biometrik) & Tahap 2 (Perankingan Bahan Makanan via SAW Tahap 1)
            </p>
          </div>
          <button
            type="button"
            onClick={onBackToForm}
            className="px-4 py-2 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 border border-slate-300 rounded-lg shadow-2xs transition"
          >
            ← Kembali ke Data Diri
          </button>
        </div>

        {/* Kotak Output 1 */}
        <Output1Card dataBiometrik={dataBiometrik} />

        {/* Informasi Clinical Hard-Filtering (Jika Ada Bahan yang Diblokir) */}
        {bahanPantangan.length > 0 && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-xs text-red-900">
            <p className="font-bold mb-1.5">
              🛡️ Clinical Hard-Filtering Aktif ({bahanPantangan.length} Bahan Pantangan Dieliminasi Otomatis):
            </p>
            <ul className="list-disc list-inside space-y-1">
              {bahanPantangan.map((item) => (
                <li key={item.id_bahan}>
                  <strong>{item.nama_bahan} ({item.id_bahan}):</strong> {item.alasan_medis}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Kotak Utama Output 2: Daftar Baris Bahan Makanan */}
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4 mb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
                Output 2 • Rekomendasi Bahan Makanan (SAW Tahap 1)
              </span>
              <h2 className="text-base font-bold text-slate-900 mt-1.5">
                Pilih Bahan Makanan yang Tersedia / Ingin Anda Olah
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-slate-600">
                Terpilih: <strong className="text-emerald-700">{selectedBahanIds.length} bahan</strong>
              </span>
              <button
                type="button"
                disabled={selectedBahanIds.length === 0 || isLoadingMenu}
                onClick={onProceedToMenu}
                className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 rounded-lg transition"
              >
                {isLoadingMenu ? 'Memproses Menu...' : 'Lanjut ke Rekomendasi Menu (Output 3) →'}
              </button>
            </div>
          </div>

          {/* Daftar Bahan Tiap Baris */}
          <div className="space-y-2.5">
            {daftarBahan.map((bahan) => (
              <BahanRowItem
                key={bahan.id_bahan}
                bahan={bahan}
                isSelected={selectedBahanIds.includes(bahan.id_bahan)}
                onToggleSelect={onToggleBahan}
                onOpenDetail={(item) => setDetailBahanAktif(item)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Modal Pop-up Detail Bahan */}
      <ModalDetailBahan
        bahan={detailBahanAktif}
        onClose={() => setDetailBahanAktif(null)}
      />
    </div>
  );
}
