-- =====================================================================
-- BLUEPRINT TEKNIS: SISTEM PENDUKUNG KEPUTUSAN NUTRI-MATCH
-- DDL & SEEDING SCRIPT UNTUK MYSQL (XAMPP)
-- Database: db_nutrimatch
-- =====================================================================

CREATE DATABASE IF NOT EXISTS db_nutrimatch;
USE db_nutrimatch;

-- Hapus tabel lama jika ada untuk menghindari konflik foreign key
DROP TABLE IF EXISTS resep_bahan_relasi;
DROP TABLE IF EXISTS pantangan_klinis;
DROP TABLE IF EXISTS resep_masakan;
DROP TABLE IF EXISTS bahan_makanan;
DROP TABLE IF EXISTS kondisi_klinis;

-- ---------------------------------------------------------------------
-- 1. Tabel Kondisi Klinis
-- ---------------------------------------------------------------------
CREATE TABLE kondisi_klinis (
    id_kondisi INT AUTO_INCREMENT PRIMARY KEY,
    nama_kondisi VARCHAR(50) NOT NULL
);

-- ---------------------------------------------------------------------
-- 2. Tabel Bahan Makanan (BM01 - BM26)
-- ---------------------------------------------------------------------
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
);

-- ---------------------------------------------------------------------
-- 3. Tabel Pantangan Klinis (Clinical Hard-Filtering)
-- ---------------------------------------------------------------------
CREATE TABLE pantangan_klinis (
    id_pantangan INT AUTO_INCREMENT PRIMARY KEY,
    id_kondisi INT NOT NULL,
    id_bahan VARCHAR(10) NOT NULL,
    alasan_medis TEXT NOT NULL,
    FOREIGN KEY (id_kondisi) REFERENCES kondisi_klinis(id_kondisi) ON DELETE CASCADE,
    FOREIGN KEY (id_bahan) REFERENCES bahan_makanan(id_bahan) ON DELETE CASCADE
);

-- ---------------------------------------------------------------------
-- 4. Tabel Resep Masakan / Menu Jadi (MJ01 - MJ13)
-- ---------------------------------------------------------------------
CREATE TABLE resep_masakan (
    id_menu VARCHAR(10) PRIMARY KEY,
    nama_menu VARCHAR(100) NOT NULL,
    deskripsi TEXT,
    serving_weight_gram FLOAT NOT NULL,
    kalori_dasar FLOAT NOT NULL,
    karbohidrat_dasar FLOAT NOT NULL,
    protein_dasar FLOAT NOT NULL,
    lemak_dasar FLOAT NOT NULL,
    kolesterol_dasar FLOAT NOT NULL,
    natrium_dasar FLOAT NOT NULL,
    metode_masak_default VARCHAR(30) DEFAULT 'Rebus/Kukus',
    faktor_serapan_minyak FLOAT DEFAULT 1.0,
    faktor_degradasi_vit FLOAT DEFAULT 0.85,
    langkah_pembuatan TEXT,
    foto_url VARCHAR(255) NOT NULL
);

-- ---------------------------------------------------------------------
-- 5. Tabel Relasi Bahan & Resep (Jaccard Similarity & Dynamic Recipe Scaler)
-- ---------------------------------------------------------------------
CREATE TABLE resep_bahan_relasi (
    id_relasi INT AUTO_INCREMENT PRIMARY KEY,
    id_menu VARCHAR(10) NOT NULL,
    id_bahan VARCHAR(10) NOT NULL,
    takaran_standar_gram FLOAT NOT NULL,
    is_bahan_utama BOOLEAN DEFAULT FALSE,
    keterangan_bumbu VARCHAR(100),
    FOREIGN KEY (id_menu) REFERENCES resep_masakan(id_menu) ON DELETE CASCADE,
    FOREIGN KEY (id_bahan) REFERENCES bahan_makanan(id_bahan) ON DELETE CASCADE
);

-- =====================================================================
-- SEEDING DATA
-- =====================================================================

-- SEEDING KONDISI KLINIS
INSERT INTO kondisi_klinis (id_kondisi, nama_kondisi) VALUES
(1, 'Normal'),
(2, 'Diabetes Melitus'),
(3, 'Hipertensi'),
(4, 'Obesitas & Kolesterol'),
(5, 'Anemia'),
(6, 'Autoimun');

-- SEEDING 26 BAHAN MAKANAN (BM01 - BM26)
INSERT INTO bahan_makanan (id_bahan, nama_bahan, bdd_persen, kalori, karbohidrat, protein, lemak, vit_a, vit_b, vit_c, kalsium, fosfor, zat_besi, natrium, kolesterol, urt, foto_url) VALUES
('BM01', 'Dada Ayam Tanpa Kulit', 100, 165, 0, 31, 3.6, 21, 0.3, 0, 15, 200, 1.0, 74, 85, '1 potong sedang', '/images/bahan/BM01.jpg'),
('BM02', 'Telur Ayam Kampung', 89, 155, 1.1, 13, 11, 520, 0.1, 0, 50, 180, 1.2, 124, 372, '1 butir', '/images/bahan/BM02.jpg'),
('BM03', 'Nasi Putih', 100, 130, 28, 2.7, 0.3, 0, 0.1, 0, 10, 43, 0.2, 5, 0, '1 centong', '/images/bahan/BM03.jpg'),
('BM04', 'Beras Merah Kukus', 100, 110, 23, 2.6, 0.9, 0, 0.2, 0, 10, 77, 0.4, 4, 0, '1 centong', '/images/bahan/BM04.jpg'),
('BM05', 'Ikan Teri Segar', 100, 77, 0, 16, 1.0, 30, 0.1, 0, 972, 253, 3.9, 850, 60, '2 sdm', '/images/bahan/BM05.jpg'),
('BM06', 'Tempe Kedelai Murni', 100, 192, 9, 19, 11, 0, 0.1, 0, 111, 266, 2.7, 9, 0, '2 potong sedang', '/images/bahan/BM06.jpg'),
('BM07', 'Bayam Hijau Segar', 71, 23, 4, 3, 0.3, 9400, 0.1, 28, 99, 49, 2.7, 79, 0, '1 mangkuk', '/images/bahan/BM07.jpg'),
('BM08', 'Ikan Nila Segar', 80, 96, 0, 20, 1.7, 0, 0.1, 0, 10, 200, 0.6, 52, 50, '1 ekor sedang', '/images/bahan/BM08.jpg'),
('BM09', 'Kacang Merah', 100, 333, 60, 24, 1.0, 0, 0.6, 0, 143, 406, 8.2, 12, 0, '3 sdm', '/images/bahan/BM09.jpg'),
('BM10', 'Kentang Rebus', 85, 87, 20, 1.9, 0.1, 0, 0.1, 13, 5, 44, 0.3, 6, 0, '1 buah sedang', '/images/bahan/BM10.jpg'),
('BM11', 'Oatmeal Gandum Utuh', 100, 389, 66, 17, 7.0, 0, 0.5, 0, 54, 523, 4.7, 2, 0, '4 sdm', '/images/bahan/BM11.jpg'),
('BM12', 'Ubi Jalar Kuning', 86, 86, 20, 1.6, 0.1, 14187, 0.1, 2.4, 30, 47, 0.6, 55, 0, '1 buah sedang', '/images/bahan/BM12.jpg'),
('BM13', 'Ikan Salmon Segar', 100, 208, 0, 20, 13, 40, 0.4, 0, 9, 200, 0.3, 59, 55, '1 potong sedang', '/images/bahan/BM13.jpg'),
('BM14', 'Udang Kupas Segar', 100, 99, 0, 24, 0.3, 0, 0.1, 0, 70, 237, 0.5, 111, 189, '5 ekor sedang', '/images/bahan/BM14.jpg'),
('BM15', 'Tahu Putih Kukus', 100, 76, 1.9, 8, 4.8, 0, 0.1, 0, 105, 97, 5.4, 7, 0, '1 potong besar', '/images/bahan/BM15.jpg'),
('BM16', 'Brokoli Hijau Segar', 59, 34, 7, 2.8, 0.4, 623, 0.1, 89, 47, 66, 0.7, 33, 0, '1 mangkuk', '/images/bahan/BM16.jpg'),
('BM17', 'Wortel Organik', 88, 41, 10, 0.9, 0.2, 16706, 0.1, 6, 33, 35, 0.3, 69, 0, '1 buah sedang', '/images/bahan/BM17.jpg'),
('BM18', 'Mentimun Segar', 97, 15, 3.6, 0.6, 0.1, 105, 0.03, 2.8, 16, 24, 0.3, 2, 0, '1 buah', '/images/bahan/BM18.jpg'),
('BM19', 'Buah Alpukat Mentega', 61, 160, 8.5, 2, 15, 146, 0.1, 10, 12, 52, 0.5, 7, 0, '1/2 buah besar', '/images/bahan/BM19.jpg'),
('BM20', 'Buah Mangga', 65, 60, 15, 0.8, 0.4, 1082, 0.1, 36, 11, 14, 0.2, 1, 0, '1/2 buah', '/images/bahan/BM20.jpg'),
('BM21', 'Daging Sapi Nirkemak', 100, 250, 0, 26, 15, 0, 0.2, 0, 18, 170, 2.6, 72, 90, '1 potong sedang', '/images/bahan/BM21.jpg'),
('BM22', 'Hati Ayam', 100, 119, 0.7, 16.9, 4.8, 3296, 0.7, 17.9, 8, 200, 9.0, 71, 345, '1 buah', '/images/bahan/BM22.jpg'),
('BM23', 'Jambu Biji Merah', 82, 68, 14, 2.6, 0.3, 31, 0.05, 228, 18, 40, 0.2, 2, 0, '1 buah sedang', '/images/bahan/BM23.jpg'),
('BM24', 'Tomat Merah', 100, 18, 3.9, 0.9, 0.2, 833, 0.1, 14, 10, 24, 0.3, 5, 0, '1 buah', '/images/bahan/BM24.jpg'),
('BM25', 'Rimpang Kunyit', 100, 312, 65, 8, 9, 0, 0.1, 25, 183, 268, 41, 38, 0, '1 ruas jari', '/images/bahan/BM25.jpg'),
('BM26', 'Extra Virgin Olive Oil', 100, 884, 0, 0, 100, 0, 0, 0, 1, 0, 0.6, 2, 0, '1 sdm', '/images/bahan/BM26.jpg');

-- SEEDING PANTANGAN KLINIS
INSERT INTO pantangan_klinis (id_kondisi, id_bahan, alasan_medis) VALUES
(2, 'BM03', 'Nasi putih memiliki indeks glikemik tinggi bagi penderita Diabetes Melitus.'),
(2, 'BM20', 'Mangga matang tinggi gula sederhana, dibatasi pada Diabetes Melitus.'),
(3, 'BM05', 'Ikan Teri mengandung natrium tinggi yang memicu lonjakan tekanan darah.'),
(4, 'BM02', 'Kuning telur memiliki kolesterol tinggi untuk profil dislipidemia/obesitas.'),
(4, 'BM14', 'Udang mengandung kolesterol cukup tinggi bila dikonsumsi berlebih.'),
(6, 'BM11', 'Oatmeal berisiko memicu reaktivitas silang gluten pada kondisi Autoimun.'),
(6, 'BM02', 'Telur dibatasi pada fase eliminasi Autoimmune Protocol (AIP) Diet.');

-- SEEDING 13 RESEP MASAKAN (MJ01 - MJ13)
INSERT INTO resep_masakan (id_menu, nama_menu, deskripsi, serving_weight_gram, kalori_dasar, karbohidrat_dasar, protein_dasar, lemak_dasar, kolesterol_dasar, natrium_dasar, metode_masak_default, faktor_serapan_minyak, faktor_degradasi_vit, langkah_pembuatan, foto_url) VALUES
('MJ01', 'Nasi Tim Ayam Telur Sehat', 'Nasi tim lembut tinggi protein mudah cerna', 280, 350, 42, 24, 9.5, 180, 110, 'Kukus', 1.0, 0.85, '1. Kukus beras bersama kaldu ayam, dada ayam cincang, dan telur hingga lunak.', '/images/menu/MJ01.jpg'),
('MJ02', 'Pepes Ikan Teri Tempe Kemangi', 'Kaya kalsium dan protein nabati tanpa minyak', 180, 220, 11, 22, 8.0, 45, 320, 'Kukus/Panggang', 1.0, 0.85, '1. Haluskan bumbu, campur teri dan tempe, bungkus daun pisang lalu kukus.', '/images/menu/MJ02.jpg'),
('MJ03', 'Sup Kacang Merah Dada Ayam Wortel', 'Sup hangat tinggi serat, zat besi, dan protein', 300, 280, 32, 25, 5.0, 55, 95, 'Rebus', 1.0, 0.80, '1. Rebus kacang merah dan dada ayam, masukkan potongan wortel dan tomat.', '/images/menu/MJ03.jpg'),
('MJ04', 'Tim Ikan Nila Bayam Nasi Merah', 'Kombinasi karbohidrat kompleks dan zat besi', 290, 310, 38, 24, 6.5, 45, 85, 'Kukus', 1.0, 0.80, '1. Kukus ikan nila dengan rempah kunyit, sajikan bersama nasi merah dan bayam.', '/images/menu/MJ04.jpg'),
('MJ05', 'Nasi Merah Ayam Panggang Brokoli', 'Tinggi protein dan antioksidan vitamin C', 310, 340, 36, 30, 8.0, 75, 90, 'Panggang', 1.1, 0.75, '1. Panggang dada ayam dengan olive oil, sajikan dengan nasi merah dan brokoli kukus.', '/images/menu/MJ05.jpg'),
('MJ06', 'Tumis Udang Brokoli Tahu Putih', 'Menu rendah karbohidrat tinggi kalsium dan protein', 240, 260, 12, 26, 11.0, 150, 140, 'Tumis', 1.2, 0.70, '1. Tumis udang dan tahu putih dengan sedikit minyak zaitun, masukkan brokoli.', '/images/menu/MJ06.jpg'),
('MJ07', 'Salmon Panggang Kentang & Wortel', 'Kaya asam lemak Omega-3 anti-inflamasi', 290, 410, 26, 25, 18.0, 55, 80, 'Panggang', 1.1, 0.75, '1. Panggang salmon bersama potongan kentang, wortel, dan olive oil.', '/images/menu/MJ07.jpg'),
('MJ08', 'Bubur Oatmeal Ayam Telur Rebus', 'Sarapan tinggi serat beta-glukan', 260, 320, 38, 22, 9.0, 190, 95, 'Rebus', 1.0, 0.90, '1. Masak oatmeal dengan air kaldu, beri suwiran dada ayam dan telur rebus.', '/images/menu/MJ08.jpg'),
('MJ09', 'Salad Buah Alpukat Mangga Jambu', 'Hidangan segar tanpa pemanasan, vitamin C 100% utuh', 220, 250, 28, 3.5, 14.0, 0, 15, 'Mentah/Segar', 1.0, 1.00, '1. Potong dadu alpukat, mangga, mentimun, dan jambu biji merah, aduk rata.', '/images/menu/MJ09.jpg'),
('MJ10', 'Steak Tempe Tahu Ubi Jalar & Bayam', 'Menu nabati tinggi serat dan isoflavon', 300, 340, 39, 20, 12.0, 0, 85, 'Panggang', 1.15, 0.75, '1. Panggang steak tempe-tahu, sajikan dengan ubi jalar rebus dan bayam.', '/images/menu/MJ10.jpg'),
('MJ11', 'Sup Hati Ayam Tomat Wortel', 'Booster Hemoglobin: Zat Besi Heme + Vitamin C', 250, 210, 12, 19, 6.5, 290, 90, 'Rebus', 1.0, 0.80, '1. Rebus hati ayam bersama jahe/kunyit, masukkan wortel dan tomat merah segar.', '/images/menu/MJ11.jpg'),
('MJ12', 'Tumis Daging Sapi Nirkemak Brokoli', 'Sinergi zat besi heme sapi dan vitamin C brokoli', 250, 330, 10, 28, 15.0, 85, 100, 'Tumis', 1.2, 0.75, '1. Tumis irisan daging sapi tanpa lemak dengan bawang dan brokoli hijau.', '/images/menu/MJ12.jpg'),
('MJ13', 'Ikan Nila Kuah Kuning (Kunyit)', 'Menu anti-inflamasi terbaik untuk profil Autoimun', 270, 280, 8, 23, 8.0, 50, 75, 'Rebus', 1.05, 0.80, '1. Masak ikan nila dalam kuah bumbu kunyit segar, tomat, dan sedikit olive oil.', '/images/menu/MJ13.jpg');

-- SEEDING RELASI BAHAN & RESEP (LENGKAP UNTUK JACCARD & DYNAMIC SCALER)
INSERT INTO resep_bahan_relasi (id_menu, id_bahan, takaran_standar_gram, is_bahan_utama, keterangan_bumbu) VALUES
('MJ01', 'BM01', 100, TRUE, 'Bahan Utama (Dada Ayam)'),
('MJ01', 'BM03', 100, FALSE, 'Karbohidrat (Nasi Putih)'),
('MJ01', 'BM02', 50, FALSE, 'Pendamping (Telur)'),
('MJ02', 'BM05', 60, TRUE, 'Bahan Utama (Ikan Teri)'),
('MJ02', 'BM06', 100, FALSE, 'Pendamping (Tempe)'),
('MJ03', 'BM09', 80, TRUE, 'Bahan Utama (Kacang Merah)'),
('MJ03', 'BM01', 80, FALSE, 'Protein (Dada Ayam)'),
('MJ03', 'BM17', 60, FALSE, 'Sayuran (Wortel)'),
('MJ04', 'BM08', 120, TRUE, 'Bahan Utama (Ikan Nila)'),
('MJ04', 'BM04', 100, FALSE, 'Karbohidrat (Beras Merah)'),
('MJ04', 'BM07', 60, FALSE, 'Sayuran (Bayam)'),
('MJ05', 'BM01', 120, TRUE, 'Bahan Utama (Dada Ayam)'),
('MJ05', 'BM04', 100, FALSE, 'Karbohidrat (Beras Merah)'),
('MJ05', 'BM16', 80, FALSE, 'Sayuran (Brokoli)'),
('MJ06', 'BM14', 100, TRUE, 'Bahan Utama (Udang)'),
('MJ06', 'BM16', 80, FALSE, 'Sayuran (Brokoli)'),
('MJ06', 'BM15', 60, FALSE, 'Pendamping (Tahu Putih)'),
('MJ07', 'BM13', 120, TRUE, 'Bahan Utama (Salmon)'),
('MJ07', 'BM10', 100, FALSE, 'Karbohidrat (Kentang)'),
('MJ07', 'BM17', 50, FALSE, 'Sayuran (Wortel)'),
('MJ07', 'BM26', 10, FALSE, 'Minyak (EVOO)'),
('MJ08', 'BM11', 70, TRUE, 'Bahan Utama (Oatmeal)'),
('MJ08', 'BM01', 60, FALSE, 'Protein (Dada Ayam)'),
('MJ08', 'BM02', 50, FALSE, 'Pendamping (Telur)'),
('MJ09', 'BM19', 100, TRUE, 'Bahan Utama (Alpukat)'),
('MJ09', 'BM20', 60, FALSE, 'Buah (Mangga)'),
('MJ09', 'BM23', 60, FALSE, 'Buah (Jambu Biji)'),
('MJ10', 'BM06', 100, TRUE, 'Bahan Utama (Tempe)'),
('MJ10', 'BM15', 60, FALSE, 'Pendamping (Tahu)'),
('MJ10', 'BM12', 100, FALSE, 'Karbohidrat (Ubi Jalar)'),
('MJ10', 'BM07', 50, FALSE, 'Sayuran (Bayam)'),
('MJ11', 'BM22', 100, TRUE, 'Bahan Utama (Hati Ayam)'),
('MJ11', 'BM24', 60, FALSE, 'Pendamping (Tomat Merah)'),
('MJ11', 'BM17', 50, FALSE, 'Sayuran (Wortel)'),
('MJ12', 'BM21', 100, TRUE, 'Bahan Utama (Daging Sapi)'),
('MJ12', 'BM16', 80, FALSE, 'Sayuran (Brokoli)'),
('MJ12', 'BM24', 40, FALSE, 'Pendamping (Tomat)'),
('MJ13', 'BM08', 120, TRUE, 'Bahan Utama (Ikan Nila)'),
('MJ13', 'BM25', 15, FALSE, 'Bumbu Anti-Inflamasi (Kunyit)'),
('MJ13', 'BM24', 50, FALSE, 'Pendamping (Tomat)'),
('MJ13', 'BM26', 10, FALSE, 'Minyak (EVOO)');
