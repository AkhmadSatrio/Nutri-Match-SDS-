import React, { useState } from 'react';

const DAFTAR_KONDISI = [
  { id: 1, nama: 'Normal', desc: 'Diet seimbang pemeliharaan kesehatan harian' },
  { id: 2, nama: 'Diabetes Melitus', desc: 'Kontrol beban glikemik & pembatasan gula sederhana' },
  { id: 3, nama: 'Hipertensi', desc: 'Restriksi natrium ketat & optimasi kalsium vaskular' },
  { id: 4, nama: 'Obesitas & Kolesterol', desc: 'Defisit kalori terukur, rendah kolesterol & lemak jenuh' },
  { id: 5, nama: 'Anemia', desc: 'Prioritas zat besi heme & sinergi absorpsi Vitamin C' },
  { id: 6, nama: 'Autoimun', desc: 'Fokus nutrisi anti-inflamasi, tinggi antioksidan & non-goreng' }
];

export default function FormBiometrik({ initialValues, onSubmit, isLoading }) {
  const [formData, setFormData] = useState(
    initialValues || {
      usia: '',
      jenis_kelamin: 'Perempuan',
      berat_badan: '',
      tinggi_badan: '',
      id_kondisi: 1
    }
  );
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'id_kondisi' ? Number(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg('');

    const usia = Number(formData.usia);
    const bb = Number(formData.berat_badan);
    const tb = Number(formData.tinggi_badan);

    if (!usia || usia < 5 || usia > 110) {
      return setErrorMsg('Masukkan usia yang valid (5 - 110 tahun).');
    }
    if (!bb || bb < 15 || bb > 300) {
      return setErrorMsg('Masukkan berat badan yang valid (15 - 300 kg).');
    }
    if (!tb || tb < 80 || tb > 250) {
      return setErrorMsg('Masukkan tinggi badan yang valid (80 - 250 cm).');
    }

    onSubmit({
      usia,
      jenis_kelamin: formData.jenis_kelamin,
      berat_badan: bb,
      tinggi_badan: tb,
      id_kondisi: Number(formData.id_kondisi)
    });
  };

  return (
    <div className="w-full max-w-xl bg-white border border-slate-200 rounded-xl shadow-sm p-6 md:p-8">
      <div className="border-b border-slate-100 pb-4 mb-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded">
          Clinical Nutrition DSS
        </span>
        <h1 className="text-2xl font-bold text-slate-900 mt-2">NUTRI-MATCH</h1>
        <p className="text-sm text-slate-600 mt-1">
          Masukkan data biometrik dan riwayat klinis Anda untuk menghitung target nutrisi serta rekomendasi bahan pangan presisi.
        </p>
      </div>

      {errorMsg && (
        <div className="mb-5 p-3.5 bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg">
          {errorMsg}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Usia (Tahun)
            </label>
            <input
              type="number"
              name="usia"
              value={formData.usia}
              onChange={handleChange}
              placeholder="Contoh: 25"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Jenis Kelamin
            </label>
            <select
              name="jenis_kelamin"
              value={formData.jenis_kelamin}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600"
            >
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Berat Badan (kg)
            </label>
            <input
              type="number"
              step="0.1"
              name="berat_badan"
              value={formData.berat_badan}
              onChange={handleChange}
              placeholder="Contoh: 65"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1.5">
              Tinggi Badan (cm)
            </label>
            <input
              type="number"
              step="0.1"
              name="tinggi_badan"
              value={formData.tinggi_badan}
              onChange={handleChange}
              placeholder="Contoh: 160"
              className="w-full px-3.5 py-2.5 border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Kondisi Klinis / Riwayat Penyakit
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {DAFTAR_KONDISI.map((item) => {
              const isSelected = Number(formData.id_kondisi) === item.id;
              return (
                <label
                  key={item.id}
                  className={`cursor-pointer border rounded-lg p-3 transition flex flex-col justify-between ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50/60 ring-1 ring-emerald-600'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">
                      {item.nama}
                    </span>
                    <input
                      type="radio"
                      name="id_kondisi"
                      value={item.id}
                      checked={isSelected}
                      onChange={handleChange}
                      className="text-emerald-600 focus:ring-emerald-500"
                    />
                  </div>
                  <span className="text-xs text-slate-500 mt-1 leading-relaxed">
                    {item.desc}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white font-semibold rounded-lg transition shadow-sm"
        >
          {isLoading ? 'Memproses Kalkulasi Klinis...' : 'Analisis Biometrik & Cari Bahan Makanan'}
        </button>
      </form>
    </div>
  );
}
