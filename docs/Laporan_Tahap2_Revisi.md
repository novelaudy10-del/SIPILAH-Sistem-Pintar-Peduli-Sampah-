> Arsip rancangan lama. Penomoran UC dan gambar yang berlaku ada pada [panduan revisi](AUDIT-SIPILAH.md) dan [diagram edisi kelas](diagrams/sipilah/).

# REVISI LAPORAN TAHAP 2 SIPILAH

## BAB 1.7 SKENARIO USE CASE

Skenario Use Case berikut menjelaskan interaksi siswa dan guru dengan aplikasi SIPILAH. Alur permainan mengikuti implementasi aplikasi: ronde berakhir saat waktu habis atau nyawa habis, sedangkan hasil disimpan setelah siswa mengklaim sertifikat.

### UC01 — Membaca Panduan Edukasi

| Elemen | Uraian |
|---|---|
| Aktor | Siswa; Guru |
| Prasyarat | Aplikasi terbuka pada halaman beranda. |
| Pemicu | Aktor memilih menu panduan edukasi. |
| Alur utama | 1. Sistem menampilkan materi edukasi dalam beberapa slide. 2. Aktor membaca slide dan berpindah menggunakan tombol navigasi. 3. Aktor menyelesaikan atau melewati panduan. 4. Sistem kembali ke halaman yang dapat digunakan untuk memulai permainan. |
| Alur alternatif | Jika aktor memilih kembali, sistem menampilkan slide sebelumnya. Jika aktor memilih lewati, sistem langsung menutup panduan. |
| Pascakondisi | Panduan ditutup; permainan belum dimulai. |

### UC02 — Memulai Permainan Pemilahan Sampah 3D

| Elemen | Uraian |
|---|---|
| Aktor | Siswa |
| Prasyarat | Aplikasi terbuka dan siswa berada di halaman beranda. |
| Pemicu | Siswa memilih tombol untuk mulai bermain. |
| Alur utama | 1. Sistem memuat arena 3D, item sampah, empat tong, skor awal, tiga nyawa, dan timer 60 detik. 2. Sistem menampilkan satu item sampah. 3. Siswa memainkan ronde dengan memilih item dan tong tujuan. 4. Sistem memperbarui skor, nyawa, dan waktu selama ronde berlangsung. |
| Alur alternatif | Jika waktu habis atau nyawa mencapai nol, sistem menghentikan ronde dan menampilkan layar hasil. |
| Pascakondisi | Ronde selesai dan ringkasan hasil ditampilkan. |

### UC03 — Mengangkat dan Melempar Sampah

| Elemen | Uraian |
|---|---|
| Aktor | Siswa |
| Prasyarat | Permainan sedang berlangsung dan sebuah item sampah tampil di arena. |
| Pemicu | Siswa memilih item sampah pada meja permainan. |
| Alur utama | 1. Sistem menandai item sebagai terpilih. 2. Siswa memilih salah satu tong. 3. Sistem menganimasikan lemparan, membandingkan kategori item dengan kategori tong, lalu mencatat hasil percobaan. 4. Sistem melanjutkan permainan dengan item berikutnya. |
| Alur alternatif | Jika timer sudah habis atau tidak ada item aktif, permainan tidak menerima aksi baru. Jika kategori tong tidak sesuai, sistem meneruskan penanganan ke UC05. |
| Pascakondisi | Satu percobaan pemilahan dicatat sebagai benar atau salah pada log sementara permainan. |

### UC04 — Menghitung Skor dan Combo

| Elemen | Uraian |
|---|---|
| Aktor | Siswa; Sistem |
| Prasyarat | Siswa sedang memainkan ronde dan sebuah lemparan telah dievaluasi. |
| Pemicu | Sistem membandingkan kategori item dengan tong yang dipilih. |
| Alur utama | 1. Jika jawaban benar, sistem menambahkan skor sebesar `100 + (combo × 20)`, menaikkan combo, dan memperbarui skor pada HUD. 2. Sistem memperbarui jumlah jawaban benar dan combo tertinggi. |
| Alur alternatif | Jika jawaban salah, sistem tidak menambah skor, mengatur combo menjadi nol, mengurangi satu nyawa, dan memperbarui HUD. |
| Pascakondisi | Skor, akurasi sementara, combo, dan nyawa mencerminkan hasil lemparan. |

### UC05 — Menerima Umpan Balik Saat Salah Memilah

| Elemen | Uraian |
|---|---|
| Aktor | Siswa; Sistem |
| Prasyarat | Siswa telah melempar item ke tong yang kategorinya tidak sesuai. |
| Pemicu | Sistem mendeteksi jawaban salah pada UC03. |
| Alur utama | 1. Sistem mencatat jawaban salah. 2. Sistem mengurangi satu nyawa dan mengatur ulang combo. 3. Sistem menampilkan penjelasan edukasi untuk item tersebut dan kategori tong yang benar. 4. Siswa membaca penjelasan; permainan berlanjut selama masih ada nyawa dan waktu. |
| Alur alternatif | Jika nyawa habis, sistem mengakhiri permainan dan menampilkan hasil. Item berikutnya dapat sudah ditampilkan ketika pesan edukasi muncul; pesan ini tidak menghentikan timer. |
| Pascakondisi | Kesalahan tercatat dan siswa menerima umpan balik edukasi. |

### UC06 — Mengisi Nama dan Menambahkan Foto

| Elemen | Uraian |
|---|---|
| Aktor | Siswa |
| Prasyarat | Ronde telah berakhir dan layar hasil ditampilkan. |
| Pemicu | Siswa mengisi nama dan memilih untuk mengambil atau mengunggah foto. |
| Alur utama | 1. Siswa memasukkan nama pada formulir hasil. 2. Secara opsional, siswa mengambil foto menggunakan webcam atau memilih berkas foto. 3. Sistem menampilkan pratinjau foto jika foto tersedia. |
| Alur alternatif | Jika akses webcam tidak tersedia atau ditolak, siswa dapat mengunggah foto atau melanjutkan tanpa foto. Jika nama kosong saat siswa mencoba mengklaim sertifikat, sistem meminta nama diisi terlebih dahulu. |
| Pascakondisi | Nama dan foto tersedia pada layar hasil untuk proses klaim sertifikat. Foto digunakan pada pratinjau sertifikat dan tidak disimpan sebagai kolom data hasil. |

### UC07 — Mengklaim dan Mengunduh Sertifikat

| Elemen | Uraian |
|---|---|
| Aktor | Siswa |
| Prasyarat | Permainan telah berakhir dan layar hasil tampil. |
| Pemicu | Siswa mengisi nama dan memilih tombol klaim sertifikat. |
| Alur utama | 1. Sistem meminta nama jika kolom masih kosong. 2. Siswa dapat mengambil foto melalui webcam atau mengunggah foto; foto bersifat opsional. 3. Setelah klaim, sistem menyimpan hasil bermain beserta status sertifikat, lalu membuat pratinjau sertifikat. 4. Siswa memilih tombol unduh untuk menyimpan sertifikat sebagai gambar PNG. |
| Alur alternatif | Jika webcam tidak tersedia atau izinnya ditolak, siswa dapat mengunggah foto atau melanjutkan tanpa foto. Jika nama belum diisi, sistem tidak melanjutkan klaim. |
| Pascakondisi | Hasil bermain tersimpan saat klaim dilakukan dan sertifikat dapat diunduh. |

### UC08 — Melihat Papan Skor

| Elemen | Uraian |
|---|---|
| Aktor | Siswa; Guru |
| Prasyarat | Aplikasi terbuka; hasil bermain mungkin sudah tersedia pada sesi aktif atau penyimpanan lokal peramban. |
| Pemicu | Aktor membuka papan skor. |
| Alur utama | 1. Sistem mengambil hasil pada sesi kelas aktif jika tersedia. 2. Sistem menampilkan nama, skor, dan waktu bermain dalam urutan skor. 3. Aktor melihat peringkat yang ditampilkan. |
| Alur alternatif | Jika hasil pada sesi aktif belum tersedia, sistem menggunakan daftar skor lokal cadangan. Jika tidak ada skor, sistem menampilkan pesan bahwa belum ada skor tersimpan. |
| Pascakondisi | Papan skor ditampilkan; data tidak diubah. |

## BAB 2 ANALISIS DAN PERANCANGAN SISTEM

### 2.3 Entity Relationship Diagram (ERD)

Gambar 2.3 menunjukkan hubungan enam tabel yang digunakan aplikasi untuk menyimpan data guru, sesi kelas, kategori, item, hasil bermain, dan log pemilahan.

![Gambar 2.3: ERD SIPILAH](./diagrams/tahap2/gambar-2-3-erd.svg)

**Gambar 2.3. Entity Relationship Diagram SIPILAH**

### 2.4 Activity Diagram Permainan

Activity Diagram pada Gambar 2.4 memisahkan aktivitas siswa dari proses yang dijalankan sistem.

![Gambar 2.4: Activity Diagram permainan pemilahan sampah](./diagrams/tahap2/gambar-2-4-activity-permainan.svg)

**Gambar 2.4. Activity Diagram Permainan Pemilahan Sampah**

### 2.5 Activity Diagram Pengelolaan Sesi dan Rapor

Activity Diagram pada Gambar 2.5 memperlihatkan guru mengelola sesi kelas dan membuka rapor. Swimlane membedakan aktivitas guru, sistem, dan penyimpanan lokal.

![Gambar 2.5: Activity Diagram pengelolaan sesi dan rapor](./diagrams/tahap2/gambar-2-5-activity-sesi-rapor.svg)

**Gambar 2.5. Activity Diagram Pengelolaan Sesi dan Rapor**

## BAB 3 PERANCANGAN PERANGKAT LUNAK

### 3.1 Class Diagram

Class Diagram pada Gambar 3.1 memodelkan entitas utama aplikasi beserta atribut, tipe data, operasi publik, dan multiplisitas relasi. Atribut privat ditandai `-`, sedangkan operasi publik ditandai `+`.

![Gambar 3.1: Class Diagram SIPILAH](./diagrams/tahap2/gambar-3-1-class-diagram.svg)

**Gambar 3.1. Class Diagram SIPILAH**

### 3.2–3.4 Sequence Diagram

Sequence Diagram pada Gambar 3.2–3.4 menunjukkan urutan interaksi aktor dan komponen sistem. Fragmen `loop` digunakan untuk proses yang berulang, sedangkan fragmen `alt` digunakan untuk percabangan kondisi.

#### Gambar 3.2. Proses Pemilahan

![Gambar 3.2: Sequence Diagram proses pemilahan](./diagrams/tahap2/gambar-3-2-sequence-pemilahan.svg)

#### Gambar 3.3. Klaim Sertifikat dan Penyimpanan Hasil

![Gambar 3.3: Sequence Diagram klaim sertifikat dan penyimpanan hasil](./diagrams/tahap2/gambar-3-3-sequence-sertifikat.svg)

#### Gambar 3.4. Pengelolaan Sesi dan Rapor Guru

![Gambar 3.4: Sequence Diagram pengelolaan sesi dan rapor guru](./diagrams/tahap2/gambar-3-4-sequence-sesi-rapor.svg)

### 3.5 State Machine Permainan

State Machine pada Gambar 3.5 menggambarkan perubahan status permainan sejak siap dimulai hingga hasil dan sertifikat ditampilkan.

![Gambar 3.5: State Machine permainan SIPILAH](./diagrams/tahap2/gambar-3-5-state-machine.svg)

**Gambar 3.5. State Machine Permainan SIPILAH**

### Aturan Operasional Permainan

- Ronde berakhir ketika timer 60 detik habis atau nyawa mencapai nol.
- Jawaban benar menambah skor sebesar `100 + (combo × 20)` dan menaikkan combo.
- Jawaban salah mengurangi satu nyawa, mengatur combo menjadi nol, dan menampilkan umpan balik edukasi tanpa menghentikan timer.
- Sistem menyimpan hasil bermain dan log pemilahan ketika siswa mengklaim sertifikat setelah mengisi nama.
- Foto webcam atau unggahan bersifat opsional dan digunakan untuk membuat sertifikat.
- Papan skor menggunakan hasil sesi aktif jika tersedia; jika tidak, sistem menampilkan daftar skor lokal cadangan.
