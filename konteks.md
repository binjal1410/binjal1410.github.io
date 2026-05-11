# Konteks Proyek - Campus Event Platform Portfolio

## 📖 Ringkasan
Proyek ini adalah demonstrasi interaktif dari sebuah sistem manajemen tiket event kampus. Awalnya dibangun menggunakan **Laravel 12**, demonstrasi ini telah dikonversi menjadi versi **Statis (HTML/CSS/JS)** agar dapat dipresentasikan sebagai portfolio di GitHub Pages tanpa memerlukan backend aktif.

## 🎯 Tujuan Konversi
1.  **Portabilitas**: Memungkinkan calon perekrut atau klien melihat fungsionalitas aplikasi secara instan tanpa perlu melakukan instalasi PHP/MySQL.
2.  **Visual Excellence**: Mempertahankan estetika "Clean White" yang premium dan responsif yang menjadi ciri khas proyek asli.
3.  **Interaktivitas**: Menunjukkan kemampuan frontend dalam mensimulasikan alur bisnis yang kompleks (Checkout, Ticketing, Admin Analytics).

## 🛠️ Proses Teknis & Tantangan
### 1. Codebase Analysis (Understand-Anything)
Sebelum konversi, seluruh arsitektur Laravel dianalisis menggunakan plugin AI **Understand-Anything**. Ini membantu memetakan hubungan antara Controller, Model, dan View sehingga logika bisnis (seperti status transaksi dan alur sertifikat) tidak hilang saat dipindahkan ke format statis.

### 2. Simulasi Navigasi & SPA Feel
Tantangan utama adalah membuat navigasi terasa mulus seperti aplikasi dinamis. Solusi yang digunakan:
- Implementasi `router.js` yang menangani transisi halaman dengan efek *fade-out*.
- Penggunaan atribut `data-link` untuk menggantikan helper `route()` Laravel.

### 3. Mock Data Strategy
Seluruh data yang biasanya berasal dari database MySQL dikonversi menjadi objek JSON di `mock-data.js`. Ini memungkinkan komponen seperti grid event dan tabel admin untuk merender data secara dinamis di sisi klien.

### 4. Admin Analytics
Visualisasi data di dashboard admin tetap dipertahankan menggunakan **Chart.js**, mensimulasikan tren pendapatan dan distribusi kategori tiket yang realistik.

## 👤 Pengembang
**Galih Hirpana** - Senior Frontend & Laravel Developer.
Proyek ini merupakan bagian dari "The Dramaturgical Archive" series.
