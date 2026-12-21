# Audit SIPILAH untuk Kelompok 05

**Kesimpulan.** Versi lokal dapat dipakai untuk demonstrasi dengan data simulasi dan untuk uji pembelajaran didampingi guru. Gunakan alias. Jangan memasukkan data pribadi siswa ke lingkungan demo. Hasil uji fungsional tidak membuktikan bahwa materi sudah efektif untuk siswa kelas 1–3.

## Temuan yang sudah diperbaiki

| Area | Kondisi awal | Perubahan dan bukti |
|---|---|---|
| Model | Bentuk dan gaya antarbenda berbeda. Rotasi penuh menyembunyikan wajah. | 16 benda dan empat tong dibuat ulang dengan geometri Three.js. Wajah tetap terlihat, dapat berkedip dan bergoyang. Lihat [galeri](Teman-SIPILAH.png). |
| Membaca | Nama benda dan instruksi hanya berupa teks. Efek bunyi tidak menjelaskan apa yang harus dipilih. | 55 klip lokal. Tekan pengeras suara untuk mengulang petunjuk. Kartu contoh menyebut nama dan menjelaskan alasannya. |
| Belajar | Siswa selalu masuk alur dengan waktu dan tekanan skor. | Tujuh kartu, contoh interaktif, latihan tanpa waktu dan hati, serta penjelasan di setiap langkah latihan. |
| B3 | Sebagian pesan menyuruh anak memasukkan benda asli ke tong. Penjelasan lampu menggeneralisasi kandungan merkuri. | Pesan mengajarkan menjauh dan memanggil orang dewasa. Empat warna berlaku di permainan. [Permen LHK 9/2024, Lampiran I](https://www.peraturan.go.id/filespengundangan/permen-lhk-no-9-tahun-2024.pdf#page=14) memuat contoh dan pemilahan sebenarnya. |
| Daur ulang | Tong kuning dan biru tampak saling bertentangan. | Materi menjelaskan bahwa plastik dan kaleng juga dapat didaur ulang. Di game, biru dikhususkan untuk kertas dan karton. |
| Masukan | Klik dan sentuhan dapat diproses berulang. Ada jeda paksa sebelum lempar. | Satu peristiwa klik per ketukan, pilihan dua langkah, papan ketik dan tombol kategori. |
| Pemulihan | WebGL gagal atau koneksi putus dapat membuat arena tidak bisa dimainkan. | Aset kelas ada di paket. Tanpa WebGL, gambar benda bisa dipilih. Cache luring dibatasi pada daftar aset game dan tidak menyimpan API. |
| Tata letak | Layar potret tertutup peringatan. Kartu guru terlalu sempit sehingga tabel terpotong. | Kamera mengikuti ukuran tampilan. Kartu guru menggunakan lebar dasbor. Tabel dapat digeser apabila diperlukan. |
| Putaran | Timer berjalan saat pembahasan. Jawaban ketiga yang salah dapat menumpuk dengan hasil. Keluar dari arena tidak menghentikan sesi. | Waktu berhenti saat pembahasan, animasi dan konfirmasi keluar. Penjelasan terakhir selesai sebelum layar hasil. |
| Skor | Poin dari editor guru diabaikan. Rincian selalu bertuliskan +100. | Poin dasar 10–500 ditambah 20 per jawaban tepat sebelumnya dalam kombo. Log baru menyimpan poin aktual. |
| Sesi | Sesi selesai dapat menjadi sasaran nilai. Papan kosong mengambil peringkat global. | Hasil diikat pada sesi awal yang masih aktif. Papan hanya membaca sepuluh hasil tertinggi sesi tujuan. Rapor menghitung giliran tersimpan. |
| Klaim | Klaim dua kali bisa menyimpan hasil berulang. | Membuka kembali pratinjau menggunakan sertifikat yang sama. Latihan tidak mengubah peringkat. |
| Privasi | Nama dan foto dapat tertinggal untuk giliran berikutnya. Sebagian teks masukan dirender sebagai HTML. | Alias dianjurkan. Kamera berhenti dan pratinjau dibersihkan. Teks dinamis pada tabel dan notifikasi ditampilkan dengan aman. Ekspor CSV menangani tanda kutip dan awalan rumus. |
| Riwayat | Penyuntingan atau penghapusan item bisa mengubah arti jawaban lama. | Log baru menyimpan nama, kategori benar, poin dan tip saat dijawab. Migrasi mempertahankan entri yang telah diubah guru. |
| Cloud | Penghapusan memercayai kesamaan ID lokal dan server. Kunci konfigurasi memiliki sumber cadangan ambigu. | Pengiriman harus diaktifkan secara khusus. Pemetaan ID memakai respons dari server saat koneksi berjalan. Hanya kunci publik anon yang dibaca dari konfigurasi. |

## Kekurangan tersisa dan urutan revisi

| Prioritas | Risiko atau batas | Tindakan berikutnya dan kriteria selesai |
|---|---|---|
| 1 • Data siswa | Login guru memakai akun contoh, tombol akses cepat dan pemeriksaan di peramban. Semua guru demo dapat melihat dan mengubah data di perangkat yang sama. Skema Supabase contoh membuka akses luas. | Gunakan autentikasi server dan aturan per sekolah, guru dan sesi. Uji dengan dua sekolah terpisah. Jangan pakai data asli sebelum hak akses, izin penggunaan foto dan masa simpan ditetapkan. |
| 1 • Salinan daring | Belum ada antrean, rekonsiliasi, pemetaan ID lintas muat ulang atau penanganan kegagalan parsial yang lengkap. Perubahan bank, status sesi, item tambahan dan data lama tidak dicerminkan secara menyeluruh. | Batasi ke simulasi. Tambahkan penyimpanan ID permanen, transaksi hasil beserta log, percobaan ulang tanpa duplikasi dan indikator status per hasil. Uji putus jaringan serta penghapusan di server uji. |
| 1 • Penyimpanan | Menghapus data situs, memakai mode privat, berganti alamat atau mengganti peramban dapat membuat riwayat tidak tersedia. CSV hanya berisi ringkasan. Beberapa operasi guru belum memulihkan kegagalan kuota. | Buat cadangan beserta impor hasil dan log. Uji batas kuota, dua tab yang menulis bersamaan, data rusak dan pemulihan. |
| 1 • Validasi | Angka 65% berasal dari perkiraan wawancara tanpa pembilang atau penyebut. Berkas awal memiliki gambar tanda tangan walau narasi menyatakan validasi tertunda. | Konfirmasi jumlah siswa, kelas, izin dan persetujuan untuk versi revisi dengan kelompok dan mitra. Tidak ada pengesahan baru dalam hasil ini. |
| 2 • Pembaca pemula | Klip lengkap berlaku untuk bank bawaan. Teks khusus bergantung pada suara Indonesia di perangkat. Anak dapat memotong narasi dengan memilih terlalu cepat. | Uji dengan anak kelas 1–3 dan pengeras suara kelas. Tambahkan rekaman guru per item dan petunjuk audio per tong tanpa mengirim pilihan. |
| 2 • Isi pelajaran | Guru dapat memilih bentuk yang tidak sesuai dengan nama, atau mengubah kategori sehingga panduan tetap dan bank aktif berbeda. Empat warna merupakan penyederhanaan. | Tambahkan pemeriksaan kecocokan dan pratinjau perubahan. Samakan contoh dengan fasilitas sekolah dan bank sampah setempat. |
| 2 • Penilaian | Skor dipengaruhi kecepatan, urutan acak, kombo dan bobot guru. Peringkat menilai giliran, sehingga nama yang sama dapat muncul berulang. Keluar sebelum menyimpan tidak membuat rapor. | Untuk evaluasi akademik, siapkan set soal yang setara, tampilkan jumlah soal yang dijawab, dan ukur pemahaman sebelum serta sesudah pembelajaran. |
| 2 • Aksesibilitas | Pemilihan benda memiliki alternatif tombol tetapi belum diaudit penuh dengan pembaca layar. Tombol kecil, kontras, keterbacaan dari belakang kelas dan fokus dialog perlu uji lapangan. | Uji proyektor, zoom, navigasi tanpa tetikus, kontras, penglihatan warna dan pembaca layar. |
| 2 • Kinerja | Target di bawah dua detik dan 60 FPS belum diukur pada Celeron 4 GB. Pengujian memakai Chrome komputer dengan ukuran layar simulasi. | Ukur pemuatan awal dan ulang, laju bingkai serta memori dalam banyak giliran. Uji Edge, Firefox, Android/iOS dan kamera fisik dengan izin. |
| 3 • Riwayat lama | Instalasi lama bisa memuat skor contoh dan log yang tidak lengkap. Poin historis yang hilang tidak bisa direkonstruksi dengan pasti. | Buat sesi baru untuk penilaian. Jangan menghapus data lama tanpa cadangan. Gunakan folder dokumentasi edisi kelas agar tidak tertukar dengan rancangan awal. |
| 3 • Pemeliharaan | Model GLB awal, paket sumber dan beberapa SQL lama ada sebagai arsip. Ada objek global dan daftar cache manual. | Pisahkan aset historis setelah disetujui pemilik. Otomatiskan daftar aset serta uji versi cache. Periksa [atribusi suara](../assets/suara/ATRIBUSI.md) sebelum distribusi di luar pendidikan nonkomersial. |

## Koreksi dokumen dan rancangan

| Gambar | Isi revisi |
|---|---|
| [1.1](diagrams/sipilah/1-1.svg) | Siswa, guru, Supabase opsional dan delapan use case. |
| [2.1](diagrams/sipilah/2-1.svg) dan [2.2](diagrams/sipilah/2-2.svg) | DFD konteks dan enam proses. Foto menjadi masukan sementara. Tidak ada printer wajib atau arus sinkronisasi penuh. |
| [2.3](diagrams/sipilah/2-3.svg) | Enam kelompok data aktual. Guru termasuk entitas. Sertifikat berupa PNG dan status klaim. |
| [2.4](diagrams/sipilah/2-4.svg) dan [2.5](diagrams/sipilah/2-5.svg) | Jalur belajar dan estafet, hati, waktu, keputusan menyimpan, penghapusan dan rekap. |
| [3.1](diagrams/sipilah/3-1.svg) | Dua belas kelas JavaScript. Nama fungsi mengikuti kode aplikasi. |
| [3.2](diagrams/sipilah/3-2.svg), [3.3](diagrams/sipilah/3-3.svg) dan [3.4](diagrams/sipilah/3-4.svg) | Urutan main, klaim dari layar hasil dan penyuntingan bank lokal. |
| [3.5](diagrams/sipilah/3-5.svg) | Sesi memiliki nilai aktif atau selesai. Sesi tujuan ditandai terpisah. |
| [4.1](diagrams/sipilah/4-1.svg) | Aplikasi satu halaman, aset lokal, cache, penyimpanan peramban dan konektor daring opsional. |
| Lampiran F | Sebelas layar yang direkam di Chrome dan galeri enam belas karakter. [Tangkapan layar](screenshots/sipilah/) dan [sketsa](wireframes/sipilah/) disimpan secara terpisah. |

## Apa yang sudah diuji

Chrome dengan profil terisolasi berhasil menjalankan dua skrip di folder `tests`. Uji menggunakan data buatan, tanpa koneksi ke basis data sekolah.

- Memuat ulang saat luring dan memeriksa bahwa 55 klip dapat didekode, berdurasi positif dan mengandung sinyal suara. Pemeriksaan pelafalan dilakukan pada sampel.
- Mengetuk layar, memakai papan ketik, mengeklik objek tiga dimensi secara langsung, membisukan suara, mendengar ulang, menyelesaikan latihan 16 benda dan bermain tanpa WebGL.
- Menjawab dua kali benar lalu tiga kali salah. Hasilnya 220 poin, kombo 2, akurasi 40% dan lima log. Waktu berhenti selama pembahasan. Uji waktu habis memakai sisa waktu yang dipersingkat.
- Menyimpan dua kali dari satu giliran dengan satu baris hasil. Mengunduh PNG dan CSV, mengunggah gambar karakter pengganti foto, lalu memastikan nama dan gambar dibersihkan.
- Membuat item bernilai 275, memeriksa skor dari klik 3D, menyunting dan menghapus item serta memeriksa riwayat. Membuka sesi kosong, menutup semua sesi, membatasi peringkat menjadi sepuluh, dan membersihkan satu sesi tanpa memengaruhi hasil lain.
- Memeriksa tampilan desktop dan simulasi ponsel. Kontrol kamera fisik, cetak dari perangkat luar, produksi daring dan dampak pembelajaran belum diuji.
