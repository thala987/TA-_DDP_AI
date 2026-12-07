# KalkuIPK — Kalkulator IP, IPK & Simulasi Target IPK

Aplikasi web statis (HTML, CSS, dan JavaScript murni tanpa framework eksternal) yang dirancang mengikuti alur flowchart **KalkuIPK**:

1. **START → Menu Utama** (`Pilih Menu 1 / 2 / 3`)
2. **Menu 1 (Hitung IPS):** Input Daftar Matkul (`Nama`, `SKS`, `Nilai Huruf` atau angka `0–100`) → panggil `konversi_nilai()` & hitung `Total Mutu / Total SKS` → panggil `tentukan_status_ipk(hasil)` → tampilkan Skor Akhir & Predikat.
3. **Menu 2 (Hitung IPK):** Input `IPK Lama`, `SKS Lama`, & `Data Semester Baru` (atau kelola riwayat lengkap per semester) → hitung `Total Mutu Kumulatif / Total SKS Kumulatif` → panggil `tentukan_status_ipk(hasil)` → tampilkan Skor Akhir & Predikat.
4. **Menu 3 (Simulasi Target IPK):** Input `IPK Saat Ini`, `SKS Ditempuh`, `SKS Rencana`, & `Target IPK` → hitung `Minimal IPS` yang dibutuhkan → cek kondisi `Minimal IPS <= 4.00?`:
   - **Ya:** Tampilkan *Minimal IPS yang Wajib Diraih* beserta strategi sebaran nilai.
   - **Tidak:** Tampilkan *Peringatan: Target Mustahil Dicapai* beserta opsi alternatif (perbaikan/mengulang mata kuliah atau tambahan SKS).
5. **Hitung Lagi?:**
   - **Ya** → Kembali ke **Menu Utama**.
   - **Tidak** → Masuk ke layar **END** (ringkasan sesi).

## Struktur File
- `index.html` — Struktur halaman (`Menu Utama`, `Tab 1: Hitung IPS`, `Tab 2: Hitung IPK`, `Tab 3: Simulasi Target IPK`, `END`, dan modal pengaturan skala nilai).
- `styles.css` — Desain responsif dengan dukungan tema Terang/Gelap (`light`/`dark`) dan mode cetak PDF.
- `app.js` — Logika perhitungan, fungsi `konversi_nilai()`, `tentukan_status_ipk(hasil)`, simulasi target IPK, grafik tren SVG, ekspor/impor JSON & CSV, serta penyimpanan otomatis di `localStorage`.

## Cara Menjalankan
Buka file `index.html` langsung di browser (Chrome, Edge, atau Firefox).
