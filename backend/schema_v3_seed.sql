-- =====================================================================
-- NUTRI-MATCH V3: DDL & SEEDING SCRIPT UNTUK MYSQL (XAMPP)
-- Database: db_nutrimatch_v3
-- =====================================================================

CREATE DATABASE IF NOT EXISTS db_nutrimatch_v3
  DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci;
USE db_nutrimatch_v3;

DROP TABLE IF EXISTS resep_bahan_relasi;
DROP TABLE IF EXISTS resep;
DROP TABLE IF EXISTS menu_makanan;
DROP TABLE IF EXISTS pantangan_klinis;
DROP TABLE IF EXISTS bahan_makanan;
DROP TABLE IF EXISTS kondisi_klinis;

-- 1. KONDISI KLINIS
CREATE TABLE kondisi_klinis (
    id_kondisi INT AUTO_INCREMENT PRIMARY KEY,
    nama_kondisi VARCHAR(50) NOT NULL
) ENGINE=InnoDB;

-- 2. BAHAN MAKANAN
CREATE TABLE bahan_makanan (
    id_bahan VARCHAR(10) PRIMARY KEY,
    nama_bahan VARCHAR(100) NOT NULL,
    bdd_persen FLOAT NOT NULL,
    kalori FLOAT NOT NULL,
    karbohidrat FLOAT NOT NULL,
    protein FLOAT NOT NULL,
    lemak FLOAT NOT NULL,
    vit_a FLOAT NOT NULL,
    vit_b FLOAT NOT NULL,
    vit_c FLOAT NOT NULL,
    kalsium FLOAT NOT NULL,
    fosfor FLOAT NOT NULL,
    zat_besi FLOAT NOT NULL,
    natrium FLOAT DEFAULT 20,
    kolesterol FLOAT DEFAULT 0,
    urt VARCHAR(50) NOT NULL,
    foto_url VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- 3. PANTANGAN KLINIS
CREATE TABLE pantangan_klinis (
    id_pantangan INT AUTO_INCREMENT PRIMARY KEY,
    id_kondisi INT NOT NULL,
    id_bahan VARCHAR(10) NOT NULL,
    alasan_medis TEXT NOT NULL,
    FOREIGN KEY (id_kondisi) REFERENCES kondisi_klinis(id_kondisi) ON DELETE CASCADE,
    FOREIGN KEY (id_bahan) REFERENCES bahan_makanan(id_bahan) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. MENU MAKANAN JADI (DIPISAH DARI RESEP)
CREATE TABLE menu_makanan (
    id_menu VARCHAR(10) PRIMARY KEY,
    nama_menu VARCHAR(100) NOT NULL,
    deskripsi TEXT,
    serving_weight_gram FLOAT NOT NULL,
    kalori_total FLOAT NOT NULL,
    karbohidrat_total FLOAT NOT NULL,
    protein_total FLOAT NOT NULL,
    lemak_total FLOAT NOT NULL,
    kolesterol_total FLOAT NOT NULL,
    natrium_total FLOAT NOT NULL,
    foto_url VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- 5. RESEP (METADATA CARA MEMASAK)
CREATE TABLE resep (
    id_resep VARCHAR(10) PRIMARY KEY,
    id_menu VARCHAR(10) NOT NULL,
    metode_masak_default VARCHAR(30) DEFAULT 'Rebus/Kukus',
    faktor_serapan_minyak FLOAT DEFAULT 1.0,
    faktor_degradasi_vit FLOAT DEFAULT 0.85,
    langkah_pembuatan TEXT,
    FOREIGN KEY (id_menu) REFERENCES menu_makanan(id_menu) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 6. RELASI BAHAN & RESEP (FK -> id_resep)
CREATE TABLE resep_bahan_relasi (
    id_relasi INT AUTO_INCREMENT PRIMARY KEY,
    id_resep VARCHAR(10) NOT NULL,
    id_bahan VARCHAR(10) NOT NULL,
    takaran_standar_gram FLOAT NOT NULL,
    is_bahan_utama BOOLEAN DEFAULT FALSE,
    keterangan_bumbu VARCHAR(100),
    FOREIGN KEY (id_resep) REFERENCES resep(id_resep) ON DELETE CASCADE,
    FOREIGN KEY (id_bahan) REFERENCES bahan_makanan(id_bahan) ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================================================
-- SEEDING DATA
-- =====================================================================

INSERT INTO kondisi_klinis (id_kondisi, nama_kondisi) VALUES
(1, 'Normal'),
(2, 'Diabetes Melitus'),
(3, 'Hipertensi'),
(4, 'Obesitas & Kolesterol'),
(5, 'Anemia'),
(6, 'Autoimun');

INSERT INTO bahan_makanan (id_bahan, nama_bahan, bdd_persen, kalori, karbohidrat, protein, lemak, vit_a, vit_b, vit_c, kalsium, fosfor, zat_besi, natrium, kolesterol, urt, foto_url) VALUES
('BM01', 'Dada Ayam Tanpa Kulit', 100, 165, 0, 31, 3.6, 21, 0.3, 0, 15, 200, 1.0, 74, 85, '1 potong sedang', '/images/pangan/bahan/BM01.jpg'),
('BM02', 'Telur Ayam Kampung', 89, 155, 1.1, 13, 11, 520, 0.1, 0, 50, 180, 1.2, 124, 372, '1 butir', '/images/pangan/bahan/BM02.jpg'),
('BM03', 'Nasi Putih', 100, 130, 28, 2.7, 0.3, 0, 0.1, 0, 10, 43, 0.2, 5, 0, '1 centong', '/images/pangan/bahan/BM03.jpg'),
('BM04', 'Beras Merah Kukus', 100, 110, 23, 2.6, 0.9, 0, 0.2, 0, 10, 77, 0.4, 4, 0, '1 centong', '/images/pangan/bahan/BM04.jpg'),
('BM05', 'Ikan Teri Segar', 100, 77, 0, 16, 1.0, 30, 0.1, 0, 972, 253, 3.9, 850, 60, '2 sdm', '/images/pangan/bahan/BM05.jpg'),
('BM06', 'Tempe Kedelai Murni', 100, 192, 9, 19, 11, 0, 0.1, 0, 111, 266, 2.7, 9, 0, '2 potong sedang', '/images/pangan/bahan/BM06.jpg'),
('BM07', 'Bayam Hijau Segar', 71, 23, 4, 3, 0.3, 9400, 0.1, 28, 99, 49, 2.7, 79, 0, '1 mangkuk', '/images/pangan/bahan/BM07.jpg'),
('BM08', 'Ikan Nila Segar', 80, 96, 0, 20, 1.7, 0, 0.1, 0, 10, 200, 0.6, 52, 50, '1 ekor sedang', '/images/pangan/bahan/BM08.jpg'),
('BM09', 'Kacang Merah', 100, 333, 60, 24, 1.0, 0, 0.6, 0, 143, 406, 8.2, 12, 0, '3 sdm', '/images/pangan/bahan/BM09.jpg'),
('BM10', 'Kentang Rebus', 85, 87, 20, 1.9, 0.1, 0, 0.1, 13, 5, 44, 0.3, 6, 0, '1 buah sedang', '/images/pangan/bahan/BM10.jpg'),
('BM11', 'Oatmeal Gandum Utuh', 100, 389, 66, 17, 7.0, 0, 0.5, 0, 54, 523, 4.7, 2, 0, '4 sdm', '/images/pangan/bahan/BM11.jpg'),
('BM12', 'Ubi Jalar Kuning', 86, 86, 20, 1.6, 0.1, 14187, 0.1, 2.4, 30, 47, 0.6, 55, 0, '1 buah sedang', '/images/pangan/bahan/BM12.jpg'),
('BM13', 'Ikan Salmon Segar', 100, 208, 0, 20, 13, 40, 0.4, 0, 9, 200, 0.3, 59, 55, '1 potong sedang', '/images/pangan/bahan/BM13.jpg'),
('BM14', 'Udang Kupas Segar', 100, 99, 0, 24, 0.3, 0, 0.1, 0, 70, 237, 0.5, 111, 189, '5 ekor sedang', '/images/pangan/bahan/BM14.jpg'),
('BM15', 'Tahu Putih Kukus', 100, 76, 1.9, 8, 4.8, 0, 0.1, 0, 105, 97, 5.4, 7, 0, '1 potong besar', '/images/pangan/bahan/BM15.jpg'),
('BM16', 'Brokoli Hijau Segar', 59, 34, 7, 2.8, 0.4, 623, 0.1, 89, 47, 66, 0.7, 33, 0, '1 mangkuk', '/images/pangan/bahan/BM16.jpg'),
('BM17', 'Wortel Organik', 88, 41, 10, 0.9, 0.2, 16706, 0.1, 6, 33, 35, 0.3, 69, 0, '1 buah sedang', '/images/pangan/bahan/BM17.jpg'),
('BM18', 'Mentimun Segar', 97, 15, 3.6, 0.6, 0.1, 105, 0.03, 2.8, 16, 24, 0.3, 2, 0, '1 buah', '/images/pangan/bahan/BM18.jpg'),
('BM19', 'Buah Alpukat Mentega', 61, 160, 8.5, 2, 15, 146, 0.1, 10, 12, 52, 0.5, 7, 0, '1/2 buah besar', '/images/pangan/bahan/BM19.jpg'),
('BM20', 'Buah Mangga', 65, 60, 15, 0.8, 0.4, 1082, 0.1, 36, 11, 14, 0.2, 1, 0, '1/2 buah', '/images/pangan/bahan/BM20.jpg'),
('BM21', 'Daging Sapi Nirkemak', 100, 250, 0, 26, 15, 0, 0.2, 0, 18, 170, 2.6, 72, 90, '1 potong sedang', '/images/pangan/bahan/BM21.jpg'),
('BM22', 'Hati Ayam', 100, 119, 0.7, 16.9, 4.8, 3296, 0.7, 17.9, 8, 200, 9.0, 71, 345, '1 buah', '/images/pangan/bahan/BM22.jpg'),
('BM23', 'Jambu Biji Merah', 82, 68, 14, 2.6, 0.3, 31, 0.05, 228, 18, 40, 0.2, 2, 0, '1 buah sedang', '/images/pangan/bahan/BM23.jpg'),
('BM24', 'Tomat Merah', 100, 18, 3.9, 0.9, 0.2, 833, 0.1, 14, 10, 24, 0.3, 5, 0, '1 buah', '/images/pangan/bahan/BM24.jpg'),
('BM25', 'Rimpang Kunyit', 100, 312, 65, 8, 9, 0, 0.1, 25, 183, 268, 41, 38, 0, '1 ruas jari', '/images/pangan/bahan/BM25.jpg'),
('BM26', 'Extra Virgin Olive Oil', 100, 884, 0, 0, 100, 0, 0, 0, 1, 0, 0.6, 2, 0, '1 sdm', '/images/pangan/bahan/BM26.jpg');

INSERT INTO pantangan_klinis (id_kondisi, id_bahan, alasan_medis) VALUES
(2, 'BM03', 'Nasi putih memiliki indeks glikemik tinggi bagi penderita Diabetes Melitus.'),
(2, 'BM20', 'Mangga matang tinggi gula sederhana, dibatasi pada Diabetes Melitus.'),
(3, 'BM05', 'Ikan Teri mengandung natrium tinggi yang memicu lonjakan tekanan darah.'),
(4, 'BM02', 'Kuning telur memiliki kolesterol tinggi untuk profil dislipidemia/obesitas.'),
(4, 'BM14', 'Udang mengandung kolesterol cukup tinggi bila dikonsumsi berlebih.'),
(6, 'BM11', 'Oatmeal berisiko memicu reaktivitas silang gluten pada kondisi Autoimun.'),
(6, 'BM02', 'Telur dibatasi pada fase eliminasi Autoimmune Protocol (AIP) Diet.');

INSERT INTO menu_makanan (id_menu, nama_menu, deskripsi, serving_weight_gram, kalori_total, karbohidrat_total, protein_total, lemak_total, kolesterol_total, natrium_total, foto_url) VALUES
('MJ01', 'Nasi Tim Ayam Telur Sehat', 'Nasi tim lembut tinggi protein mudah cerna', 280, 350, 42, 24, 9.5, 180, 110, '/images/pangan/menu/MJ01.jpg'),
('MJ02', 'Pepes Ikan Teri Tempe Kemangi', 'Kaya kalsium dan protein nabati tanpa minyak', 180, 220, 11, 22, 8.0, 45, 320, '/images/pangan/menu/MJ02.jpg'),
('MJ03', 'Sup Kacang Merah Dada Ayam Wortel', 'Sup hangat tinggi serat, zat besi, dan protein', 300, 280, 32, 25, 5.0, 55, 95, '/images/pangan/menu/MJ03.jpg'),
('MJ04', 'Tim Ikan Nila Bayam Nasi Merah', 'Kombinasi karbohidrat kompleks dan zat besi', 290, 310, 38, 24, 6.5, 45, 85, '/images/pangan/menu/MJ04.jpg'),
('MJ05', 'Nasi Merah Ayam Panggang Brokoli', 'Tinggi protein dan antioksidan vitamin C', 310, 340, 36, 30, 8.0, 75, 90, '/images/pangan/menu/MJ05.jpg'),
('MJ06', 'Tumis Udang Brokoli Tahu Putih', 'Menu rendah karbohidrat tinggi kalsium dan protein', 240, 260, 12, 26, 11.0, 150, 140, '/images/pangan/menu/MJ06.jpg'),
('MJ07', 'Salmon Panggang Kentang & Wortel', 'Kaya asam lemak Omega-3 anti-inflamasi', 290, 410, 26, 25, 18.0, 55, 80, '/images/pangan/menu/MJ07.jpg'),
('MJ08', 'Bubur Oatmeal Ayam Telur Rebus', 'Sarapan tinggi serat beta-glukan', 260, 320, 38, 22, 9.0, 190, 95, '/images/pangan/menu/MJ08.jpg'),
('MJ09', 'Salad Buah Alpukat Mangga Jambu', 'Hidangan segar tanpa pemanasan, vitamin C 100% utuh', 220, 250, 28, 3.5, 14.0, 0, 15, '/images/pangan/menu/MJ09.jpg'),
('MJ10', 'Steak Tempe Tahu Ubi Jalar & Bayam', 'Menu nabati tinggi serat dan isoflavon', 300, 340, 39, 20, 12.0, 0, 85, '/images/pangan/menu/MJ10.jpg'),
('MJ11', 'Sup Hati Ayam Tomat Wortel', 'Booster Hemoglobin: Zat Besi Heme + Vitamin C', 250, 210, 12, 19, 6.5, 290, 90, '/images/pangan/menu/MJ11.jpg'),
('MJ12', 'Tumis Daging Sapi Nirkemak Brokoli', 'Sinergi zat besi heme sapi dan vitamin C brokoli', 250, 330, 10, 28, 15.0, 85, 100, '/images/pangan/menu/MJ12.jpg'),
('MJ13', 'Ikan Nila Kuah Kuning (Kunyit)', 'Menu anti-inflamasi terbaik untuk profil Autoimun', 270, 280, 8, 23, 8.0, 50, 75, '/images/pangan/menu/MJ13.jpg');

INSERT INTO resep (id_resep, id_menu, metode_masak_default, faktor_serapan_minyak, faktor_degradasi_vit, langkah_pembuatan) VALUES
('RSP01', 'MJ01', 'Rebus/Kukus', 1.0, 0.85, '1. Persiapan: Cuci bersih beras, cincang halus dada ayam, dan siapkan kaldu ayam murni. Kocok lepas telur kampung. 2. Proses Masak: Tumis sebentar ayam cincang tanpa minyak dengan api kecil, lalu campurkan dengan beras, telur kocok, dan kaldu ke dalam wadah tahan panas. 3. Penyajian: Kukus selama 40-45 menit hingga tekstur menjadi lunak menyerupai tim. Angkat dan sajikan selagi hangat.'),
('RSP02', 'MJ02', 'Rebus/Kukus', 1.0, 0.85, '1. Persiapan: Cuci bersih ikan teri segar dan potong dadu tempe kedelai. Haluskan bumbu bawang dan kemiri, siapkan daun pisang dan kemangi. 2. Proses Masak: Campurkan teri, tempe, bumbu halus, dan daun kemangi, lalu bungkus rapi dengan daun pisang. Kukus selama 25-30 menit hingga matang. 3. Penyajian: Bisa dipanggang sebentar di atas teflon agar harum, lalu sajikan hangat.'),
('RSP03', 'MJ03', 'Rebus/Kukus', 1.0, 0.80, '1. Persiapan: Rendam kacang merah semalaman lalu tiriskan. Potong dadu dada ayam dan iris wortel bulat tipis. 2. Proses Masak: Rebus kacang merah hingga setengah empuk, masukkan dada ayam dan masak hingga kaldu keluar. Tambahkan wortel dan bumbu secukupnya. 3. Penyajian: Masak hingga semua bahan empuk, angkat dan sajikan dalam mangkuk hangat.'),
('RSP04', 'MJ04', 'Rebus/Kukus', 1.0, 0.80, '1. Persiapan: Bersihkan ikan nila dan lumuri sedikit kunyit halus. Siapkan beras merah yang sudah dicuci dan petik daun bayam hijau. 2. Proses Masak: Kukus ikan nila selama 20 menit hingga matang merata. Masak beras merah menjadi nasi dan rebus bayam sebentar selama 2 menit. 3. Penyajian: Tata nasi merah, ikan nila kukus, dan bayam di piring saji. Hidangkan hangat.'),
('RSP05', 'MJ05', 'Panggang', 1.1, 0.75, '1. Persiapan: Marinasi dada ayam dengan bumbu rempah dan sedikit olive oil. Potong kuntum brokoli dan siapkan nasi merah. 2. Proses Masak: Panggang dada ayam di teflon atau oven hingga matang kecokelatan. Kukus brokoli selama 3-4 menit agar tetap renyah dan vitamin C terjaga. 3. Penyajian: Sajikan ayam panggang bersama nasi merah dan brokoli kukus.'),
('RSP06', 'MJ06', 'Tumis', 1.2, 0.70, '1. Persiapan: Kupas dan bersihkan udang, potong dadu tahu putih, serta siapkan kuntum brokoli yang sudah dicuci. 2. Proses Masak: Tumis bawang putih dengan sedikit minyak zaitun, masukkan udang hingga berubah warna, lalu tambahkan tahu putih dan brokoli. 3. Penyajian: Aduk cepat selama 2-3 menit hingga matang merata, angkat dan sajikan segera.'),
('RSP07', 'MJ07', 'Panggang', 1.1, 0.75, '1. Persiapan: Keringkan fillet salmon dengan tisu dapur, potong dadu kentang rebus dan wortel. Olesi tipis dengan olive oil. 2. Proses Masak: Panggang salmon bersama kentang dan wortel pada suhu 180C selama 15-18 menit hingga salmon matang lembut. 3. Penyajian: Angkat dari panggangan, tata rapi di piring saji dan hidangkan hangat.'),
('RSP08', 'MJ08', 'Rebus/Kukus', 1.0, 0.90, '1. Persiapan: Siapkan oatmeal gandum utuh, rebus dan suwir dada ayam, serta rebus telur ayam kampung hingga matang. 2. Proses Masak: Masak oatmeal dengan air kaldu ayam selama 5 menit sambil diaduk hingga mengental lembut. 3. Penyajian: Tuang bubur oatmeal ke mangkuk, beri topping suwiran dada ayam dan belahan telur rebus.'),
('RSP09', 'MJ09', 'Mentah/Segar', 1.0, 1.00, '1. Persiapan: Kupas dan potong dadu buah alpukat mentega, mangga, serta jambu biji merah tanpa biji. 2. Proses Masak: Hidangan disajikan segar tanpa proses pemanasan agar 100% kandungan vitamin C dan enzim tetap utuh. 3. Penyajian: Campurkan seluruh potongan buah dalam mangkuk saji, aduk perlahan dan nikmati segar.'),
('RSP10', 'MJ10', 'Panggang', 1.15, 0.75, '1. Persiapan: Haluskan tempe dan tahu putih lalu bentuk menjadi patty steak. Kupas ubi jalar kuning dan siangi bayam hijau. 2. Proses Masak: Panggang patty tempe-tahu di atas teflon anti lengket hingga kedua sisi kecokelatan. Rebus ubi jalar hingga empuk dan blansir bayam sebentar. 3. Penyajian: Sajikan steak tempe-tahu bersama ubi jalar dan bayam.'),
('RSP11', 'MJ11', 'Rebus/Kukus', 1.0, 0.80, '1. Persiapan: Cuci bersih hati ayam dan lumuri sedikit jahe untuk mengurangi aroma amis. Potong wortel dan tomat merah segar. 2. Proses Masak: Didihkan air dengan geprekan kunyit, masukkan hati ayam hingga matang, lalu tambahkan wortel. 3. Penyajian: Masukkan irisan tomat merah sesaat sebelum api dimatikan agar vitamin C tetap terjaga, lalu sajikan hangat.'),
('RSP12', 'MJ12', 'Tumis', 1.2, 0.75, '1. Persiapan: Iris tipis daging sapi tanpa lemak melawan serat. Siapkan kuntum brokoli hijau dan potongan tomat merah. 2. Proses Masak: Tumis bawang putih, masukkan daging sapi dan aduk cepat hingga berubah warna, lalu masukkan brokoli dan sedikit air. 3. Penyajian: Tambahkan tomat merah di akhir pemasakan, aduk sebentar dan sajikan hangat.'),
('RSP13', 'MJ13', 'Rebus/Kukus', 1.05, 0.80, '1. Persiapan: Bersihkan ikan nila. Haluskan bumbu kuning (rimpang kunyit, bawang merah, bawang putih, kemiri) dan potong tomat merah segar. 2. Proses Masak: Tumis bumbu kuning dengan sedikit olive oil hingga harum, tuangkan air secukupnya dan didihkan, lalu masukkan ikan nila hingga empuk. 3. Penyajian: Tambahkan irisan tomat sesaat sebelum api dimatikan. Angkat dan hidangkan hangat.');

INSERT INTO resep_bahan_relasi (id_resep, id_bahan, takaran_standar_gram, is_bahan_utama, keterangan_bumbu) VALUES
('RSP01', 'BM01', 100, TRUE, 'Bahan Utama (Dada Ayam)'),
('RSP01', 'BM03', 100, FALSE, 'Karbohidrat (Nasi Putih)'),
('RSP01', 'BM02', 50, FALSE, 'Pendamping (Telur)'),
('RSP02', 'BM05', 60, TRUE, 'Bahan Utama (Ikan Teri)'),
('RSP02', 'BM06', 100, FALSE, 'Pendamping (Tempe)'),
('RSP03', 'BM09', 80, TRUE, 'Bahan Utama (Kacang Merah)'),
('RSP03', 'BM01', 80, FALSE, 'Protein (Dada Ayam)'),
('RSP03', 'BM17', 60, FALSE, 'Sayuran (Wortel)'),
('RSP04', 'BM08', 120, TRUE, 'Bahan Utama (Ikan Nila)'),
('RSP04', 'BM04', 100, FALSE, 'Karbohidrat (Beras Merah)'),
('RSP04', 'BM07', 60, FALSE, 'Sayuran (Bayam)'),
('RSP05', 'BM01', 120, TRUE, 'Bahan Utama (Dada Ayam)'),
('RSP05', 'BM04', 100, FALSE, 'Karbohidrat (Beras Merah)'),
('RSP05', 'BM16', 80, FALSE, 'Sayuran (Brokoli)'),
('RSP06', 'BM14', 100, TRUE, 'Bahan Utama (Udang)'),
('RSP06', 'BM16', 80, FALSE, 'Sayuran (Brokoli)'),
('RSP06', 'BM15', 60, FALSE, 'Pendamping (Tahu Putih)'),
('RSP07', 'BM13', 120, TRUE, 'Bahan Utama (Salmon)'),
('RSP07', 'BM10', 100, FALSE, 'Karbohidrat (Kentang)'),
('RSP07', 'BM17', 50, FALSE, 'Sayuran (Wortel)'),
('RSP07', 'BM26', 10, FALSE, 'Minyak (EVOO)'),
('RSP08', 'BM11', 70, TRUE, 'Bahan Utama (Oatmeal)'),
('RSP08', 'BM01', 60, FALSE, 'Protein (Dada Ayam)'),
('RSP08', 'BM02', 50, FALSE, 'Pendamping (Telur)'),
('RSP09', 'BM19', 100, TRUE, 'Bahan Utama (Alpukat)'),
('RSP09', 'BM20', 60, FALSE, 'Buah (Mangga)'),
('RSP09', 'BM23', 60, FALSE, 'Buah (Jambu Biji)'),
('RSP10', 'BM06', 100, TRUE, 'Bahan Utama (Tempe)'),
('RSP10', 'BM15', 60, FALSE, 'Pendamping (Tahu)'),
('RSP10', 'BM12', 100, FALSE, 'Karbohidrat (Ubi Jalar)'),
('RSP10', 'BM07', 50, FALSE, 'Sayuran (Bayam)'),
('RSP11', 'BM22', 100, TRUE, 'Bahan Utama (Hati Ayam)'),
('RSP11', 'BM24', 60, FALSE, 'Pendamping (Tomat Merah)'),
('RSP11', 'BM17', 50, FALSE, 'Sayuran (Wortel)'),
('RSP12', 'BM21', 100, TRUE, 'Bahan Utama (Daging Sapi)'),
('RSP12', 'BM16', 80, FALSE, 'Sayuran (Brokoli)'),
('RSP12', 'BM24', 40, FALSE, 'Pendamping (Tomat)'),
('RSP13', 'BM08', 120, TRUE, 'Bahan Utama (Ikan Nila)'),
('RSP13', 'BM25', 15, FALSE, 'Bumbu Anti-Inflamasi (Kunyit)'),
('RSP13', 'BM24', 50, FALSE, 'Pendamping (Tomat)'),
('RSP13', 'BM26', 10, FALSE, 'Minyak (EVOO)');
