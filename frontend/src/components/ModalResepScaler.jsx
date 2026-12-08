import React, { useState, useEffect } from 'react';
import axiosClient from '../api/axiosClient';

const METODE_MASAK_OPTIONS = [
  { value: 'Mentah/Segar', label: 'Mentah / Segar (Tanpa Pemanasan)', oilFactor: 1.0, vitRetention: 1.0 },
  { value: 'Rebus/Kukus', label: 'Rebus / Kukus (Bebas Minyak)', oilFactor: 1.0, vitRetention: 0.85 },
  { value: 'Panggang', label: 'Panggang / Bakar (Minim Minyak)', oilFactor: 1.1, vitRetention: 0.75 },
  { value: 'Tumis', label: 'Tumis (Sedikit Minyak)', oilFactor: 1.25, vitRetention: 0.70 },
  { value: 'Goreng', label: 'Goreng / Deep Fry (Tinggi Minyak)', oilFactor: 1.65, vitRetention: 0.45 }
];

/**
 * Memecah string langkah_pembuatan V3 (mis. "1. Persiapan: ... 2. Proses Masak: ... 3. Penyajian: ...")
 * menjadi array tahapan terstruktur agar mudah dibaca.
 */
function parseLangkahPembuatan(rawText) {
  if (!rawText || typeof rawText !== 'string') return [];

  const normalized = rawText.replace(/\r\n/g, '\n').trim();
  const stageRegex = /(?:^|\s)(\d+)\.\s*([^:\n]{2,35}):\s*/g;
  const matches = [...normalized.matchAll(stageRegex)];

  if (matches.length === 0) {
    return [{ stepNumber: null, title: 'Langkah Memasak', body: normalized }];
  }

  return matches.map((match, idx) => {
    const startIdx = match.index + match[0].length;
    const endIdx = idx + 1 < matches.length ? matches[idx + 1].index : normalized.length;
    return {
      stepNumber: match[1],
      title: match[2].trim(),
      body: normalized.slice(startIdx, endIdx).trim()
    };
  });
}

export default function ModalResepScaler({ menu, onClose }) {
  if (!menu) return null;

  const komposisiAwal = menu.komposisi_bahan || [];
  const bahanUtamaObj = komposisiAwal.find((b) => Boolean(b.is_bahan_utama)) || komposisiAwal[0] || {
    nama_bahan: 'Bahan Utama',
    takaran_standar_gram: 100
  };

  const standarGramUtama = Number(bahanUtamaObj.takaran_standar_gram) || 100;

  const [inputGramUtama, setInputGramUtama] = useState(standarGramUtama);
  const [metodeMasak, setMetodeMasak] = useState(
    METODE_MASAK_OPTIONS.some((m) => m.value === menu.metode_masak_default)
      ? menu.metode_masak_default
      : 'Rebus/Kukus'
  );
  const [simulasiBackend, setSimulasiBackend] = useState(null);

  // Kalkulasi Proporsi Real-Time (Linear Ratio) & Sinkronisasi Backend
  useEffect(() => {
    const validGram = Number(inputGramUtama) > 0 ? Number(inputGramUtama) : standarGramUtama;

    const timer = setTimeout(async () => {
      try {
        const res = await axiosClient.post('/menu/simulasi', {
          id_menu: menu.id_menu,
          gram_bahan_utama: validGram,
          metode_masak: metodeMasak
        });
        if (res.data?.success) {
          setSimulasiBackend(res.data.data);
        }
      } catch {
        // Fallback kalkulasi di sisi client jika sedang mengetik cepat
        setSimulasiBackend(null);
      }
    }, 200);

    return () => clearTimeout(timer);
  }, [inputGramUtama, metodeMasak, menu.id_menu, standarGramUtama]);

  // Perhitungan instan di UI agar responsif 0ms saat pengguna mengotak-atik angka
  const gramAktif = Number(inputGramUtama) > 0 ? Number(inputGramUtama) : 0;
  const rasioSkala = Number((gramAktif / standarGramUtama).toFixed(2));

  const methodCfg = METODE_MASAK_OPTIONS.find((m) => m.value === metodeMasak) || METODE_MASAK_OPTIONS[1];
  const baseOil = Number(menu.faktor_serapan_minyak) || 1.0;
  const relativeOil = methodCfg.oilFactor / baseOil;

  const lemakSkala = Number((menu.lemak_dasar * rasioSkala * relativeOil).toFixed(1));
  const ekstraKaloriMinyak = Math.max(0, (lemakSkala - menu.lemak_dasar * rasioSkala) * 9);
  const kaloriSkala = Number((menu.kalori_dasar * rasioSkala + ekstraKaloriMinyak).toFixed(1));
  const proteinSkala = Number((menu.protein_dasar * rasioSkala).toFixed(1));
  const karboSkala = Number((menu.karbohidrat_dasar * rasioSkala).toFixed(1));
  const beratSajiSkala = Number((menu.serving_weight_gram * rasioSkala).toFixed(1));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full p-6 shadow-xl my-8">
        {/* Header Modal */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4 mb-5">
          <div>
            <span className="text-xs font-bold uppercase text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
              Smart Kitchen Simulator • Dynamic Recipe Scaler
            </span>
            <h3 className="text-lg font-bold text-slate-900 mt-1.5">
              Resep: {menu.nama_menu}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 text-sm font-bold px-2.5 py-1 rounded border border-slate-200"
          >
            Tutup ✕
          </button>
        </div>

        {/* Panel Kontrol Otak-Atik Gramasi Bahan Utama & Metode Masak */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mb-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3">
            Otak-Atik Takaran Bahan Utama & Teknik Memasak
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Takaran {bahanUtamaObj.nama_bahan} (Gram)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="10"
                  max="1000"
                  step="5"
                  value={inputGramUtama}
                  onChange={(e) => setInputGramUtama(e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
                <button
                  type="button"
                  onClick={() => setInputGramUtama(standarGramUtama)}
                  className="px-2.5 py-2 text-xs font-semibold text-slate-600 bg-white border border-slate-300 rounded-lg hover:bg-slate-100 shrink-0"
                >
                  Reset ({standarGramUtama}g)
                </button>
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Standar resep: <strong>{standarGramUtama}g</strong> • Rasio proporsi aktif: <strong className="text-emerald-700">{rasioSkala}x</strong>
              </p>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Metode Memasak (Cooking Multiplier)
              </label>
              <select
                value={metodeMasak}
                onChange={(e) => setMetodeMasak(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                {METODE_MASAK_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <p className="text-[11px] text-slate-500 mt-1">
                Serapan Minyak: <strong>{methodCfg.oilFactor}x</strong> • Retensi Vit C: <strong>{Math.round(methodCfg.vitRetention * 100)}%</strong>
              </p>
            </div>
          </div>

          {methodCfg.oilFactor >= 1.5 && (
            <div className="mt-3 p-2.5 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800">
              <strong>⚠️ Peringatan Klinis:</strong> Mengubah teknik masak menjadi <em>Goreng</em> meningkatkan serapan lemak jenuh secara signifikan dan merusak hingga 55% kandungan Vitamin C.
            </div>
          )}
        </div>

        {/* Daftar Komposisi Bahan & Bumbu yang Terskala Otomatis */}
        <div className="mb-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
            Takaran Bahan & Bumbu (Disesuaikan Otomatis — Rasio {rasioSkala}x)
          </h4>
          <div className="border border-slate-200 rounded-lg divide-y divide-slate-200">
            {komposisiAwal.map((item) => {
              const takaranBaru = Number((Number(item.takaran_standar_gram) * rasioSkala).toFixed(1));
              return (
                <div
                  key={item.id_relasi || item.id_bahan}
                  className="flex items-center justify-between px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <span className="font-semibold text-slate-900">{item.nama_bahan}</span>
                    <span className="text-slate-500 ml-1.5">({item.keterangan_bumbu})</span>
                    {Boolean(item.is_bahan_utama) && (
                      <span className="ml-2 text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                        Bahan Acuan
                      </span>
                    )}
                  </div>
                  <div className="text-right">
                    <span className="text-slate-400 line-through mr-2">
                      {item.takaran_standar_gram}g
                    </span>
                    <strong className="text-sm font-bold text-emerald-700">
                      {takaranBaru} gram
                    </strong>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Ringkasan Gizi Hasil Simulasi Real-Time */}
        <div className="mb-5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Estimasi Gizi Akhir Setelah Penyesuaian Porsi & Metode Masak
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-slate-500 block">Berat Saji</span>
              <strong className="text-slate-900 text-sm">
                {simulasiBackend?.gizi_hasil_simulasi?.serving_weight_gram ?? beratSajiSkala} g
              </strong>
            </div>
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-slate-500 block">Kalori</span>
              <strong className="text-slate-900 text-sm">
                {simulasiBackend?.gizi_hasil_simulasi?.kalori ?? kaloriSkala} kkal
              </strong>
            </div>
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-slate-500 block">Karbohidrat</span>
              <strong className="text-slate-900 text-sm">
                {simulasiBackend?.gizi_hasil_simulasi?.karbohidrat ?? karboSkala} g
              </strong>
            </div>
            <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-slate-500 block">Protein</span>
              <strong className="text-emerald-700 text-sm">
                {simulasiBackend?.gizi_hasil_simulasi?.protein ?? proteinSkala} g
              </strong>
            </div>
            <div className="p-2.5 bg-amber-50 border border-amber-200 rounded-lg">
              <span className="text-amber-800 block">Lemak Akhir</span>
              <strong className="text-amber-900 text-sm">
                {simulasiBackend?.gizi_hasil_simulasi?.lemak ?? lemakSkala} g
              </strong>
            </div>
          </div>
        </div>

        {/* Instruksi Pembuatan (3 Tahapan Memasak V3) */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
            Tahapan Memasak &amp; Penyajian
          </h4>
          {(() => {
            const tahapan = parseLangkahPembuatan(menu.langkah_pembuatan);
            if (tahapan.length === 0) {
              return (
                <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-500 italic">
                  Instruksi memasak belum tersedia untuk menu ini.
                </div>
              );
            }

            return (
              <div className="space-y-2.5">
                {tahapan.map((stage, idx) => (
                  <div
                    key={stage.stepNumber || idx}
                    className="flex gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-xl"
                  >
                    <div className="shrink-0 w-6 h-6 rounded-full bg-emerald-700 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                      {stage.stepNumber || idx + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h5 className="text-xs font-bold uppercase tracking-wide text-slate-900 mb-1">
                        {stage.title}
                      </h5>
                      <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">
                        {stage.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
