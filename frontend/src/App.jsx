import React, { useState } from 'react';
import axiosClient from './api/axiosClient';
import HalamanDataDiri from './pages/HalamanDataDiri';
import HalamanOutput1Dan2 from './pages/HalamanOutput1Dan2';
import HalamanOutput3 from './pages/HalamanOutput3';

export default function App() {
  // Step 1: Data Diri, Step 2: Output 1 & 2, Step 3: Output 3
  const [stepHalaman, setStepHalaman] = useState(1);
  const [formInputUser, setFormInputUser] = useState(null);
  const [dataBiometrik, setDataBiometrik] = useState(null);
  const [dataBahan, setDataBahan] = useState(null);
  const [selectedBahanIds, setSelectedBahanIds] = useState([]);
  const [dataMenu, setDataMenu] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Handler Submit Form Data Diri -> Menuju Halaman Output 1 & Output 2
  const handleProsesBiometrikDanBahan = async (payloadForm) => {
    setIsLoading(true);
    try {
      setFormInputUser(payloadForm);

      const [resBio, resBahan] = await Promise.all([
        axiosClient.post('/biometrik', payloadForm),
        axiosClient.get(`/bahan?id_kondisi=${payloadForm.id_kondisi}`)
      ]);

      setDataBiometrik(resBio.data.data);
      setDataBahan(resBahan.data.data);

      // Default centang 2 bahan teratas agar user mudah mencoba
      const top2Ids = (resBahan.data.data?.daftar_bahan_ranking || [])
        .slice(0, 2)
        .map((b) => b.id_bahan);
      setSelectedBahanIds(top2Ids);

      setStepHalaman(2);
    } catch (error) {
      alert(
        error.response?.data?.message ||
          'Gagal menghubungi server backend. Pastikan Express.js dan MySQL XAMPP sudah berjalan.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Handler Checkbox Pemilihan Bahan di Output 2
  const handleToggleBahan = (idBahan) => {
    setSelectedBahanIds((prev) =>
      prev.includes(idBahan) ? prev.filter((id) => id !== idBahan) : [...prev, idBahan]
    );
  };

  // Handler Lanjut ke Output 3 (Rekomendasi Menu)
  const handleProsesRekomendasiMenu = async () => {
    if (selectedBahanIds.length === 0) return;
    setIsLoading(true);
    try {
      const resMenu = await axiosClient.post('/menu/rekomendasi', {
        id_kondisi: formInputUser?.id_kondisi || 1,
        selected_bahan_ids: selectedBahanIds
      });
      setDataMenu(resMenu.data.data);
      setStepHalaman(3);
    } catch (error) {
      alert(error.response?.data?.message || 'Gagal memuat rekomendasi menu.');
    } finally {
      setIsLoading(false);
    }
  };

  if (stepHalaman === 2) {
    return (
      <HalamanOutput1Dan2
        dataBiometrik={dataBiometrik}
        dataBahan={dataBahan}
        selectedBahanIds={selectedBahanIds}
        onToggleBahan={handleToggleBahan}
        onBackToForm={() => setStepHalaman(1)}
        onProceedToMenu={handleProsesRekomendasiMenu}
        isLoadingMenu={isLoading}
      />
    );
  }

  if (stepHalaman === 3) {
    return (
      <HalamanOutput3
        dataBiometrik={dataBiometrik}
        dataMenu={dataMenu}
        onBackToOutput2={() => setStepHalaman(2)}
        onBackToForm={() => setStepHalaman(1)}
      />
    );
  }

  return (
    <HalamanDataDiri
      initialValues={formInputUser}
      onSubmitBiometrik={handleProsesBiometrikDanBahan}
      isLoading={isLoading}
    />
  );
}
