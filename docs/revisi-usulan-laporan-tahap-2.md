# Usulan Revisi Laporan Tahap 2 SIPILAH

> **Status: draf untuk ditinjau.** Dokumen ini hanya mengusulkan revisi untuk skenario Use Case dan diagram Bab 2–3. Ini bukan konversi lengkap PDF. Isi disusun dengan membandingkan perilaku aplikasi pada repositori, terutama `js/dbStore.js`, `js/three/gameLogic3D.js`, `js/app.js`, `js/leaderboard.js`, dan `database/db_pilah_sampah.sql`.
>
> Skenario UC02, UC04, dan UC06 yang sudah ada di laporan perlu dipertahankan, lalu diselaraskan dengan catatan implementasi di bagian akhir. Berkas sumber PDF tidak tersedia di repositori, sehingga nomor halaman, tata letak, dan gambar asli perlu dicocokkan kembali sebelum ekspor final.

## 1.7 Skenario Use Case

Tambahkan lima skenario berikut untuk melengkapi UC01–UC08.

### UC01 — Membaca Panduan Edukasi

| Elemen | Uraian |
|---|---|
| Aktor | Siswa; Guru |
| Prasyarat | Aplikasi terbuka pada halaman beranda. |
| Pemicu | Aktor memilih menu panduan edukasi. |
| Alur utama | 1. Sistem menampilkan materi edukasi dalam beberapa slide. 2. Aktor membaca slide dan berpindah menggunakan tombol navigasi. 3. Aktor menyelesaikan atau melewati panduan. 4. Sistem kembali ke halaman yang dapat digunakan untuk memulai permainan. |
| Alur alternatif | Jika aktor memilih kembali, sistem menampilkan slide sebelumnya. Jika aktor memilih lewati, sistem langsung menutup panduan. |
| Pascakondisi | Panduan ditutup; permainan belum dimulai. |

### UC03 — Mengangkat dan Melempar Sampah

| Elemen | Uraian |
|---|---|
| Aktor | Siswa |
| Prasyarat | Permainan sedang berlangsung dan sebuah item sampah tampil di arena. |
| Pemicu | Siswa memilih item sampah pada meja permainan. |
| Alur utama | 1. Sistem menandai item sebagai terpilih. 2. Siswa memilih salah satu tong. 3. Sistem menganimasikan lemparan, membandingkan kategori item dengan kategori tong, lalu mencatat hasil percobaan. 4. Sistem melanjutkan permainan dengan item berikutnya. |
| Alur alternatif | Jika timer sudah habis atau tidak ada item aktif, permainan tidak menerima aksi baru. Jika kategori tong tidak sesuai, sistem meneruskan penanganan ke UC05. |
| Pascakondisi | Satu percobaan pemilahan dicatat sebagai benar atau salah pada log sementara permainan. |

### UC05 — Menerima Umpan Balik Saat Salah Memilah

| Elemen | Uraian |
|---|---|
| Aktor | Siswa; Sistem |
| Prasyarat | Siswa telah melempar item ke tong yang kategorinya tidak sesuai. |
| Pemicu | Sistem mendeteksi jawaban salah pada UC03. |
| Alur utama | 1. Sistem mencatat jawaban salah. 2. Sistem mengurangi satu nyawa dan mengatur ulang combo. 3. Sistem menampilkan penjelasan edukasi untuk item tersebut dan kategori tong yang benar. 4. Siswa membaca penjelasan; permainan berlanjut selama masih ada nyawa dan waktu. |
| Alur alternatif | Jika nyawa habis, sistem mengakhiri permainan dan menampilkan hasil. Item berikutnya dapat sudah ditampilkan ketika pesan edukasi muncul; pesan ini tidak menghentikan timer. |
| Pascakondisi | Kesalahan tercatat dan siswa menerima umpan balik edukasi. |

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

## Koreksi dan Kelengkapan Diagram Bab 2–3

### Penempatan Gambar 2.3 dan Gambar 3.5

- **Gambar 2.3 — ERD** harus menampilkan entitas dan relasi basis data, bukan diagram perubahan status.
- **Gambar 3.5 — State Machine** harus menampilkan status dan transisi sesi/permainan.
- Pastikan gambar, nomor, dan caption mengikuti urutan bab. Jangan hanya menukar caption jika isi visualnya masih diagram yang keliru.

Berikut rancangan ERD yang mengikuti enam tabel yang digunakan aplikasi:

```mermaid
erDiagram
    tb_guru ||--o{ tb_sesi_kelas : membuat
    tb_sesi_kelas ||--o{ tb_hasil_bermain : memiliki
    tb_kategori_sampah ||--o{ tb_item_sampah : mengelompokkan
    tb_hasil_bermain ||--o{ tb_log_pemilahan : mencatat
    tb_item_sampah ||--o{ tb_log_pemilahan : dipilah
    tb_kategori_sampah ||--o{ tb_log_pemilahan : dipilih

    tb_guru {
        int id_guru PK
        varchar nama_guru
        varchar asal_sekolah
        varchar username
        varchar password
        timestamp created_at
    }
    tb_sesi_kelas {
        int id_sesi PK
        int id_guru FK
        varchar kode_sesi
        varchar nama_kelas
        date tanggal_sesi
        varchar status_sesi
        timestamp created_at
    }
    tb_kategori_sampah {
        int id_kategori PK
        varchar nama_kategori
        varchar warna_tong
        text deskripsi_singkat
    }
    tb_item_sampah {
        int id_item PK
        int id_kategori FK
        varchar nama_item
        varchar kode_model_3d
        int poin_dasar
        text pesan_edukasi_salah
    }
    tb_hasil_bermain {
        int id_hasil PK
        int id_sesi FK
        varchar nama_siswa
        int skor_akhir
        int akurasi_persen
        int max_combo
        varchar status_sertifikat
        datetime waktu_bermain
    }
    tb_log_pemilahan {
        int id_log PK
        int id_hasil FK
        int id_item FK
        int id_kategori_dipilih FK
        tinyint is_benar
        timestamp created_at
    }
```

### Gambar 3.5 — State Machine Permainan

```mermaid
stateDiagram-v2
    [*] --> Siap
    Siap --> Berlangsung: Mulai permainan
    Berlangsung --> Berlangsung: Jawaban benar / item berikutnya
    Berlangsung --> Berlangsung: Jawaban salah / nyawa berkurang
    Berlangsung --> Hasil: Timer habis atau nyawa habis
    Hasil --> Sertifikat: Nama diisi dan klaim dipilih
    Sertifikat --> Hasil: Tutup pratinjau
    Hasil --> Siap: Main lagi
    Sertifikat --> [*]: Selesai
```

### Gambar 2.4–2.5 — Activity Diagram dengan Swimlane

Gunakan partisi/lane yang jelas untuk aktor dan sistem. Berikut rancangan alur permainan yang dapat dijadikan acuan gambar:

```mermaid
flowchart LR
    subgraph Siswa
        A([Mulai]) --> B[Pilih item sampah]
        C[Pilih tong]
        H[Baca umpan balik]
    end
    subgraph Sistem
        D[Animasi lemparan dan cek kategori]
        E{Kategori sesuai?}
        F[Catat jawaban benar]
        G[Catat jawaban salah, kurangi nyawa, reset combo]
        I{Waktu habis atau nyawa habis?}
        J[Tampilkan hasil]
    end
    B --> C --> D --> E
    E -- Ya --> F --> I
    E -- Tidak --> G --> H --> I
    I -- Tidak --> B
    I -- Ya --> J --> K([Selesai])
```

Diagram kedua dapat memakai alur pengelolaan sesi dan rapor berikut. Lane memisahkan **Guru**, **Sistem**, dan **Penyimpanan lokal**.

```mermaid
flowchart LR
    subgraph Guru
        A([Mulai]) --> B[Masukkan username dan password]
        E[Pilih buat sesi atau buka rapor]
        K[Masukkan nama kelas dan kode sesi]
        N[Pilih sesi rapor]
        Q([Selesai])
    end
    subgraph Sistem
        C[Validasi akun guru]
        D{Akun cocok?}
        F[Tampilkan dashboard]
        G{Pilih tindakan}
        H[Validasi kode sesi]
        I{Kode belum digunakan?}
        J[Tampilkan pesan kesalahan]
        L[Tampilkan sesi baru]
        O[Minta data hasil sesi]
        P[Tampilkan rapor]
    end
    subgraph PenyimpananLokal
        R[Baca akun]
        S[Simpan sesi baru]
        T[Baca hasil dan log sesi]
    end
    B --> C --> R --> D
    D -- Tidak --> J --> B
    D -- Ya --> F --> E --> G
    G -- Buat sesi --> K --> H --> I
    I -- Tidak --> J
    I -- Ya --> S --> L --> Q
    G -- Buka rapor --> N --> O --> T --> P --> Q
```

### Gambar 3.1 — Class Diagram

ERD di atas bukan Class Diagram. Pada Class Diagram, gunakan `+` untuk operasi publik dan `-` untuk atribut privat; cantumkan tipe atribut dan multiplisitas relasi. Rancangan konseptual di bawah mengikuti entitas aplikasi dan operasi penyimpanan yang ditemukan pada repo.

```mermaid
classDiagram
    class Guru {
        -int id_guru
        -String nama_guru
        -String asal_sekolah
        -String username
    }
    class SesiKelas {
        -int id_sesi
        -int id_guru
        -String kode_sesi
        -String nama_kelas
        -Date tanggal_sesi
        -String status_sesi
    }
    class KategoriSampah {
        -int id_kategori
        -String nama_kategori
        -String warna_tong
    }
    class ItemSampah {
        -int id_item
        -int id_kategori
        -String nama_item
        -String kode_model_3d
        -int poin_dasar
    }
    class HasilBermain {
        -int id_hasil
        -int id_sesi
        -String nama_siswa
        -int skor_akhir
        -int akurasi_persen
        -int max_combo
        -String status_sertifikat
    }
    class LogPemilahan {
        -int id_log
        -int id_hasil
        -int id_item
        -int id_kategori_dipilih
        -Boolean is_benar
    }
    class DatabaseStore {
        +getActiveSesi() SesiKelas
        +getAllItems() ItemSampah[]
        +saveHasilBermain() HasilBermain
    }

    Guru "1" --> "0..*" SesiKelas : membuat
    SesiKelas "1" --> "0..*" HasilBermain : memiliki
    KategoriSampah "1" --> "0..*" ItemSampah : mengelompokkan
    HasilBermain "1" --> "0..*" LogPemilahan : memiliki
    ItemSampah "1" --> "0..*" LogPemilahan : dicatat pada
    KategoriSampah "1" --> "0..*" LogPemilahan : dipilih pada
    DatabaseStore ..> SesiKelas : mengelola
    DatabaseStore ..> ItemSampah : membaca
    DatabaseStore ..> HasilBermain : menyimpan
```

> Tipe pada diagram mengikuti tipe kolom skema SQL secara konseptual. Sesuaikan tipe `Date`/`Boolean` dengan notasi UML yang diwajibkan dosen bila perlu.

### Gambar 3.2–3.4 — Sequence Diagram dengan Fragmen

Setiap interaksi berulang harus berada di dalam fragmen `loop`; percabangan kondisi harus menggunakan fragmen `alt`.

#### Gambar 3.2 — Proses Pemilahan

```mermaid
sequenceDiagram
    actor Siswa
    participant Game as GameEngine3D
    loop Selama timer dan nyawa masih tersedia
        Siswa->>Game: Pilih item dan tong
        Game->>Game: Bandingkan kategori
        alt Kategori benar
            Game->>Game: Tambah skor dan combo
        else Kategori salah
            Game->>Game: Catat pada log sementara, kurangi nyawa, reset combo
            Game-->>Siswa: Tampilkan umpan balik edukasi
        end
    end
    Game-->>Siswa: Tampilkan hasil permainan
```

#### Gambar 3.3 — Klaim Sertifikat dan Penyimpanan Hasil

```mermaid
sequenceDiagram
    actor Siswa
    participant App as SIPILAHApp
    participant Store as DatabaseStore
    participant Cloud as CloudDatabaseConnector
    participant Cert as CertificateGenerator
    Siswa->>App: Isi nama
    opt Foto disertakan
        Siswa->>App: Ambil atau unggah foto
    end
    Siswa->>App: Pilih klaim sertifikat
    App->>Store: Simpan hasil dan log
    Store->>Store: Tulis ke LocalStorage
    opt Koneksi Cloud tersedia
        Store->>Cloud: Sinkronkan hasil
    end
    App->>Cert: Buat pratinjau sertifikat
    Cert-->>Siswa: Tampilkan sertifikat
    Siswa->>Cert: Unduh sertifikat PNG
```

#### Gambar 3.4 — Pengelolaan Sesi dan Rapor Guru

```mermaid
sequenceDiagram
    actor Guru
    participant Dashboard as TeacherDashboard
    participant Store as DatabaseStore
    participant Cloud as CloudDatabaseConnector
    Guru->>Dashboard: Buat sesi kelas
    Dashboard->>Store: createSesi(namaKelas, kodeSesi)
    Store->>Store: Simpan sesi ke LocalStorage
    opt Koneksi Cloud tersedia
        Store->>Cloud: Sinkronkan sesi baru
    end
    Guru->>Dashboard: Buka rapor sesi
    Dashboard->>Store: Minta hasil dan log sesi
    Store-->>Dashboard: Kembalikan data lokal
    Dashboard-->>Guru: Tampilkan rapor
```

## Catatan Penyelarasan dengan Implementasi Repo

Sebelum draf ini dipindahkan ke laporan final, selaraskan pernyataan terkait alur berikut:

- Permainan berakhir ketika timer habis **atau** nyawa habis.
- Skor benar dihitung dengan rumus `100 + (combo * 20)`, bukan `100 × combo`.
- Kesalahan mengurangi nyawa, mereset combo, dan menampilkan umpan balik; item berikutnya dapat muncul segera dan timer tidak berhenti.
- Hasil bermain disimpan ketika siswa mengklaim sertifikat dan mengisi nama, bukan langsung saat layar hasil pertama kali tampil.
- Foto webcam/unggahan bersifat opsional dan digunakan untuk membuat sertifikat.
- Papan skor mengambil hasil dari sesi aktif jika tersedia; jika tidak, ia menggunakan daftar skor lokal cadangan.
