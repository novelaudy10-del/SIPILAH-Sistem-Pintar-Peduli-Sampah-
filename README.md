# 🌿 SIPILAH — Sistem Pintar Peduli Sampah

> **Game Edukasi Pemilahan Sampah 3D Interaktif Berbasis Web untuk Siswa Sekolah Dasar**
> Proyek Rekayasa Perangkat Lunak (TINFCW243408) — Program Studi S1 Teknik Informatika, Fakultas Ilmu Komputer, Universitas Kuningan (UNIKU)
> Bekerja sama dengan Mitra Sekolah: **SDN 1 Ciawilor** & **SDN 2 Ciawilor**, Kabupaten Kuningan.

---

## 📌 Latar Belakang & Masalah Riil

Pemilahan sampah sejak dini merupakan fondasi penting dalam membentuk karakter peduli lingkungan hidup. Berdasarkan hasil observasi dan wawancara lapangan kami di dua sekolah mitra:

1. **SDN 1 Ciawilor (Mitra Utama):** Memiliki program pembiasaan unggulan bernama **SEMUTLIS (Sepuluh Menit Peduli Lingkungan Sekitar)** yang dipandu oleh **Bapak Agung Febriyana, S.Pd.** Siswa rutin membersihkan ruang kelas dan halaman sebelum pelajaran dimulai, namun masih sering kesulitan membedakan sampah yang dapat membusuk (organik) dan sampah pabrik (anorganik).
2. **SDN 2 Ciawilor (Mitra Pendukung):** Dipandu oleh **Bapak Tris Mulyo Purnomo, S.Pd.**, yang berfokus pada pembiasaan disiplin mandiri untuk siswa fase awal (Kelas 1, 2, dan 3 SD; rentang usia 6–9 tahun).

## Mulai bermain di kelas

Ekstrak seluruh paket jika menggunakan ZIP. Buka **index.html** di Chrome. Di Windows, **Buka_Game.bat** juga dapat menjalankan server lokal dengan Python. Gunakan cara membuka, alamat, dan profil peramban yang sama setiap kali mengakses data kelas.

1. Buka **Belajar** untuk mendengar tujuh kartu petunjuk dan contoh. Tekan ikon pengeras suara untuk mendengar ulang.
2. Pilih **Latihan** agar anak bisa mengenal benda tanpa batas waktu atau kehilangan hati. Ketuk benda, lalu ketuk tong. Dengan papan ketik, gunakan spasi untuk memilih benda, angka 1–4 untuk tong dan R untuk mengulang suara.
3. Pilih **Main Estafet** untuk bermain bergantian. Setiap giliran memiliki 60 detik waktu memilih dan tiga hati. Waktu berhenti saat lemparan dan pembahasan. Poin berasal dari bobot benda ditambah 20 untuk setiap jawaban tepat sebelumnya dalam kombo.
4. Gunakan nama samaran untuk menyimpan hasil dan membuat sertifikat PNG. Foto bersifat opsional. **Papan Skor** memuat hingga sepuluh hasil tertinggi dalam sesi tujuan.
5. Di **Mode Guru**, kelola sesi dan bank benda, periksa rincian jawaban atau unduh ringkasan CSV. Buat sesi baru agar hasil lama dan nilai contoh dari versi sebelumnya tetap terpisah.

Empat warna di dalam permainan membantu anak membedakan organik (hijau), plastik dan logam (kuning), bahan berbahaya (merah), serta kertas dan karton (biru). Jika menemukan benda berbahaya sungguhan, anak perlu menjauh dan memanggil orang dewasa.

## Aset dan penyimpanan

- Three.js membangun 16 benda dan empat tong di `js/three/models.js`. Gambar di `assets/teman` dapat dipilih saat WebGL tidak tersedia. GLB dan arsip sumber lama disimpan sebagai referensi.
- Materi di `js/lessons.js` memakai 55 klip lokal. Teks khusus dari guru memerlukan suara bahasa Indonesia di perangkat. Lihat [atribusi audio](assets/suara/ATRIBUSI.md).
- Data disimpan di peramban. Berkas lokal dan alamat HTTP memiliki ruang penyimpanan berbeda. Menghapus data situs dapat menghapus hasil. Service worker di localhost atau HTTPS menyimpan aset permainan setelah pemuatan awal.
- **Gunakan data simulasi.** Akun guru demo dan akses cepat belum membatasi data antarguru. Aturan akses SQL contoh terlalu luas untuk informasi siswa. Konektor Supabase bersifat opsional dan belum menyinkronkan semua perubahan. Untuk demo dengan data buatan, fungsi di `api/config.js` memakai `SIPILAH_CLOUD_ENABLED=true`, `SUPABASE_URL` dan kunci publik `SUPABASE_ANON_KEY`. Jangan kirim kunci rahasia ke peramban.

## Dokumentasi revisi

- [Audit, prioritas perbaikan dan hasil pengujian](docs/AUDIT-SIPILAH.md)
- [Galeri 16 karakter](docs/Teman-SIPILAH.png)
- [Diagram](docs/diagrams/sipilah/), [sketsa layar](docs/wireframes/sipilah/) dan [tampilan aplikasi](docs/screenshots/sipilah/)

Dokumen dan gambar lama di luar subfolder revisi merupakan arsip. Salinan Word untuk penyerahan disimpan terpisah karena memuat data pribadi.

## Pengujian lokal

Dengan Node.js, Python dan Chrome terpasang, jalankan `npm install` sekali. Jalankan `python -m http.server 8341 --bind 127.0.0.1` dari akar proyek. Di terminal kedua, jalankan `npm test`. Dua skrip Playwright memeriksa alur file lokal dan server luring dengan data simulasi.

---

## 👥 Tim Pengembang (Kelompok 05 - SANY)

Proyek ini dirancang dan dikembangkan dengan penuh dedikasi oleh mahasiswa **Program Studi S1 Teknik Informatika, Fakultas Ilmu Komputer, Universitas Kuningan**:

| Nama Anggota | NIM | Peran Scrum |
| --- | --- | --- |
| **Salwa Hamdunah** | 20240810129 | Product Owner |
| **Novelia Audy Wijaya** | 20240810098 | Scrum Master |
| **Yeyen Ai Nurhidayati** | 20240810020 | Developer |
| **Arie Muhammad Syahrial** | 20240810091 | Developer |

---

## 🙏 Ucapan Terima Kasih

Kami menyampaikan rasa terima kasih dan penghargaan yang tulus kepada:

* **Bapak Agung Febriyana, S.Pd.** beserta keluarga besar **SDN 1 Ciawilor**, atas keterbukaan dan bimbingannya mengenai implementasi program SEMUTLIS.
* **Bapak Tris Mulyo Purnomo, S.Pd.** beserta bapak/ibu guru **SDN 2 Ciawilor**, atas masukan berharga mengenai karakteristik dan psikologi bermain siswa kelas rendah (fase A).
* Dosen Pengampu Mata Kuliah **Rekayasa Perangkat Lunak**, Fakultas Ilmu Komputer, Universitas Kuningan.

---

*Dibuat dengan semangat peduli lingkungan oleh Kelompok 05 - SANY © 2026.*
