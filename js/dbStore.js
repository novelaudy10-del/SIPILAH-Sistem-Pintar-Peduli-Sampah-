/* ==========================================================================
   dbStore.js - Relational LocalStorage Engine for Game Edukasi Pemilahan Sampah
   Meniru struktur 6 Tabel MySQL (db_pilah_sampah.sql)
   Mendukung Sesi Kelas Guru ("Main Bareng"), Rapor Siswa, & Bank Sampah
   Kelompok 05 - SANY (Teknik Informatika UNIKU)
   ========================================================================== */

(function() {
  const STORAGE_PREFIX = 'sany_pilah_';

  // Seed Data Awal
  const SEED_GURU = [
    { id_guru: 1, nama_guru: 'Agung Febriyana, S.Pd.', asal_sekolah: 'SDN 1 Ciawilor', username: 'agung_sdn1', password: 'guru123' },
    { id_guru: 2, nama_guru: 'Tris Mulyo Purnomo, S.Pd.', asal_sekolah: 'SDN 2 Ciawilor', username: 'tris_sdn2', password: 'guru123' }
  ];

  const SEED_SESI = [
    { id_sesi: 1, id_guru: 1, kode_sesi: 'CIAWI-2A', nama_kelas: 'Kelas 2A - SEMUTLIS', tanggal_sesi: '2026-11-20', status_sesi: 'aktif' },
    { id_sesi: 2, id_guru: 2, kode_sesi: 'CIAWI2-1B', nama_kelas: 'Kelas 1B - Pembiasaan Disiplin', tanggal_sesi: '2026-11-19', status_sesi: 'selesai' }
  ];

  const SEED_KATEGORI = [
    { id_kategori: 1, nama_kategori: 'Organik', warna_tong: 'Hijau (#10b981)', deskripsi_singkat: 'Sisa makanan, daun, kulit buah yang membusuk dan terurai alami jadi kompos.' },
    { id_kategori: 2, nama_kategori: 'Anorganik', warna_tong: 'Kuning (#f59e0b)', deskripsi_singkat: 'Plastik, kaleng, bungkus makanan yang tidak bisa membusuk alami.' },
    { id_kategori: 3, nama_kategori: 'B3 Berbahaya', warna_tong: 'Merah (#ef4444)', deskripsi_singkat: 'Baterai bekas, lampu bohlam, termometer raksa, dan botol kimia berbahaya.' },
    { id_kategori: 4, nama_kategori: 'Daur Ulang', warna_tong: 'Biru (#06b6d4)', deskripsi_singkat: 'Kardus, kertas buku tulis, koran bekas, dan karton kemasan yang dapat diolah lagi.' }
  ];

  const SEED_ITEMS = Object.entries(lessons.items).map(([code,[name,tip]],index) => ({
    id_item:index+1, id_kategori:1+Math.floor(index/4), kode_model_3d:'gltf_'+code,
    nama_item:name, poin_dasar:100, pesan_edukasi_salah:tip
  }));
  // Only upgrade untouched legacy names/tips. Leave teacher edits and scores in place.
  const legacy = [
  [
    "Kulit Pisang",
    "Kulit pisang cepat membusuk alami dan kaya nutrisi untuk menyuburkan tanah (Organik - Hijau)."
  ],
  [
    "Sisa Gigitan Apel",
    "Sisa buah & makanan cepat membusuk menjadi pupuk kompos alami! Masukkan ke tong Hijau (Organik)."
  ],
  [
    "Daun Kering",
    "Daun gugur termasuk sampah organik halaman sekolah yang sangat mudah terurai (Organik - Hijau)."
  ],
  [
    "Roti Kadaluarsa",
    "Sisa roti dan bekal makanan termasuk sampah organik yang mudah membusuk (Organik - Hijau)."
  ],
  [
    "Botol Air Minum Plastik",
    "Botol plastik butuh 450 tahun untuk hancur! Wajib dipilah ke tempat Anorganik (Kuning)."
  ],
  [
    "Kaleng Minuman Soda",
    "Kaleng alumunium bisa dilebur & didaur ulang berkali-kali. Masukkan ke tong Kuning (Anorganik)."
  ],
  [
    "Bebek Mainan Plastik",
    "Mainan berbahan plastik sintetis tidak dapat membusuk alami. Masukkan ke tong Kuning (Anorganik)."
  ],
  [
    "Gelas Minuman & Sedotan",
    "Sedotan & gelas plastik berbahaya bagi saluran air sekolah dan biota sungai/laut (Anorganik - Kuning)."
  ],
  [
    "Baterai Bekas",
    "Baterai bekas mengandung racun logam berat yang mencemari air tanah! Masukkan ke tong Merah (B3)."
  ],
  [
    "Lampu Bohlam Bekas",
    "Pecahan kaca bohlam & serbuk gas merkuri di dalamnya sangat berbahaya bagi tangan siswa (B3 - Merah)."
  ],
  [
    "Botol Obat Kimia",
    "Sisa obat & botol kimia mengandung zat aktif berbahaya bila tertelan sembarangan (B3 - Merah)."
  ],
  [
    "Termometer Raksa",
    "Cairan raksa pada termometer sangat beracun bagi pernapasan dan kulit manusia! (B3 - Merah)."
  ],
  [
    "Kardus Box",
    "Mendaur ulang kardus menyelamatkan pohon hutan dari penebangan liar! Masukkan ke tong Biru (Daur Ulang)."
  ],
  [
    "Kertas Buku Bekas",
    "Kertas buku tulis bekas dipilah ke tong Biru agar dapat diolah kembali menjadi lembaran baru."
  ],
  [
    "Koran Bekas",
    "Koran bekas dapat diolah menjadi bubur kertas atau kerajinan kreatif (Daur Ulang - Biru)."
  ],
  [
    "Karton Susu Kotak",
    "Karton kemasan susu sekolah dipilah ke tempat sampah Daur Ulang (Biru)."
  ]
];

  class DatabaseStore {
    constructor() {
      this.init();
    }

    // Helper localStorage
    _get(table) {
      try {
        const val = localStorage.getItem(STORAGE_PREFIX + table);
        return val ? JSON.parse(val) : null;
      } catch (e) {
        console.error('dbStore read error for table:', table, e);
        return null;
      }
    }

    _set(table, data) {
      try {
        localStorage.setItem(STORAGE_PREFIX + table, JSON.stringify(data));
        return true;
      } catch (e) {
        console.error('dbStore write error for table:', table, e);
        return false;
      }
    }

    init(forceReset = false) {
      if (forceReset || !this._get('tb_guru')) {
        this._set('tb_guru', SEED_GURU);
        this._set('tb_sesi_kelas', SEED_SESI);
        this._set('tb_kategori_sampah', SEED_KATEGORI);
        this._set('tb_item_sampah', SEED_ITEMS);
        this._set('tb_hasil_bermain', []);
        this._set('tb_log_pemilahan', []);
        this._set('current_active_sesi_id', 1);
      } else if (!this._get('lessons_v2')) {
        const items = this._get('tb_item_sampah') || [];
        for (const item of items) {
          const n = item.id_item - 1, seed = SEED_ITEMS[n];
          if (!seed || item.kode_model_3d !== seed.kode_model_3d || item.id_kategori !== seed.id_kategori) continue;
          if (item.nama_item === legacy[n][0]) item.nama_item = seed.nama_item;
          if (item.pesan_edukasi_salah === legacy[n][1]) item.pesan_edukasi_salah = seed.pesan_edukasi_salah;
        }
        if (items.length) this._set('tb_item_sampah',items);
      }
      this._set('lessons_v2',true);
      const oldLogs = this._get('tb_log_pemilahan') || [];
      if (oldLogs.some(l=>!l.nama_item)) {
        const items = this.getAllItems();
        for (const log of oldLogs) {
          const item = items.find(i=>i.id_item===log.id_item);
          if (item && !log.nama_item) Object.assign(log,{nama_item:item.name,id_kategori_benar:item.id_kategori,pesan_edukasi:item.tip});
        }
        this._set('tb_log_pemilahan',oldLogs);
      }
    }

    // ==========================================
    // 1. AUTENTIKASI GURU
    // ==========================================
    teacherLogin(username, password) {
      const teachers = this._get('tb_guru') || [];
      const teacher = teachers.find(g => g.username.toLowerCase() === (username || '').trim().toLowerCase() && g.password === (password || '').trim());
      if (teacher) {
        sessionStorage.setItem('sany_logged_teacher', JSON.stringify({
          id_guru: teacher.id_guru,
          nama_guru: teacher.nama_guru,
          asal_sekolah: teacher.asal_sekolah,
          username: teacher.username
        }));
        return { success: true, teacher };
      }
      return { success: false, message: 'Username atau password guru tidak cocok.' };
    }

    getCurrentTeacher() {
      try {
        const t = sessionStorage.getItem('sany_logged_teacher');
        return t ? JSON.parse(t) : null;
      } catch (e) {
        return null;
      }
    }

    teacherLogout() {
      sessionStorage.removeItem('sany_logged_teacher');
    }

    getAllGuru() {
      return this._get('tb_guru') || [];
    }

    // ==========================================
    // 2. SESI KELAS ("MAIN BARENG" DI KELAS)
    // ==========================================
    getAllSesi() {
      const list = this._get('tb_sesi_kelas') || [];
      const gurus = this.getAllGuru();
      const results = this._get('tb_hasil_bermain') || [];

      return list.map(s => {
        const guru = gurus.find(g => g.id_guru === s.id_guru) || { nama_guru: 'Guru Wali' };
        const studentCount = results.filter(r => r.id_sesi === s.id_sesi).length;
        return {
          ...s,
          nama_guru: guru.nama_guru,
          asal_sekolah: guru.asal_sekolah,
          jumlah_siswa: studentCount
        };
      });
    }

    getActiveSesi() {
      const list = this._get('tb_sesi_kelas') || [];
      const activeId = this._get('current_active_sesi_id');
      let sesi = list.find(s => s.id_sesi === Number(activeId) && s.status_sesi === 'aktif');
      if (!sesi) {
        sesi = list.find(s => s.status_sesi === 'aktif');
        if (sesi) {
          this._set('current_active_sesi_id', sesi.id_sesi);
        }
      }
      return sesi || null;
    }

    setActiveSesi(idSesi) {
      const list = this._get('tb_sesi_kelas') || [];
      const target = list.find(s => s.id_sesi === Number(idSesi));
      if (target) {
        target.status_sesi = 'aktif';
        this._set('tb_sesi_kelas', list);
        this._set('current_active_sesi_id', Number(idSesi));
        return true;
      }
      return false;
    }

    createSesi(namaKelas, kodeSesi, idGuru = 1) {
      const list = this._get('tb_sesi_kelas') || [];
      if (!namaKelas.trim() || !kodeSesi.trim()) return {success:false,message:'Isi nama kelas dan kode sesi.'};
      const cleanKode = (kodeSesi || 'SESI-' + Math.floor(100 + Math.random() * 900)).trim().toUpperCase();

      // Check unique code
      if (list.some(s => s.kode_sesi === cleanKode)) {
        return { success: false, message: `Kode Sesi "${cleanKode}" sudah digunakan! Harap ganti kode sesi.` };
      }

      const newId = list.reduce((max, s) => Math.max(max, s.id_sesi),this._get('max_sesi_id') || 2)+1;
      this._set('max_sesi_id',newId);
      const today = new Date().toISOString().split('T')[0];

      const newSesi = {
        id_sesi: newId,
        id_guru: Number(idGuru),
        kode_sesi: cleanKode,
        nama_kelas: (namaKelas || 'Kelas Baru').trim(),
        tanggal_sesi: today,
        status_sesi: 'aktif'
      };

      list.unshift(newSesi);
      this._set('tb_sesi_kelas', list);
      this._set('current_active_sesi_id', newId);

      // Asynchronous Cloud Sync (Supabase / Hosted Database)
      try {
        if (window.cloudDB && typeof window.cloudDB.syncSesiBaru === 'function') {
          window.cloudDB.syncSesiBaru(newSesi);
        }
      } catch (e) {}

      return { success: true, sesi: newSesi };
    }

    toggleSesiStatus(idSesi) {
      const list = this._get('tb_sesi_kelas') || [];
      const sesi = list.find(s => s.id_sesi === Number(idSesi));
      if (sesi) {
        sesi.status_sesi = sesi.status_sesi === 'aktif' ? 'selesai' : 'aktif';
        this._set('tb_sesi_kelas', list);
        return sesi;
      }
      return null;
    }

    deleteSesi(idSesi) {
      let list = this._get('tb_sesi_kelas') || [];
      if (list.length <= 1) {
        return { success: false, message: 'Tidak dapat menghapus sesi terakhir. Minimal harus ada 1 sesi kelas!' };
      }
      list = list.filter(s => s.id_sesi !== Number(idSesi));
      this._set('tb_sesi_kelas', list);

      // Clean cascaded results & logs
      let hasil = this._get('tb_hasil_bermain') || [];
      const deletedHasilIds = hasil.filter(h => h.id_sesi === Number(idSesi)).map(h => h.id_hasil);
      hasil = hasil.filter(h => h.id_sesi !== Number(idSesi));
      this._set('tb_hasil_bermain', hasil);

      let logs = this._get('tb_log_pemilahan') || [];
      logs = logs.filter(l => !deletedHasilIds.includes(l.id_hasil));
      this._set('tb_log_pemilahan', logs);

      this.getActiveSesi();

      // Sync delete to Cloud
      if (window.cloudDB && typeof window.cloudDB.deleteSesi === 'function') {
        window.cloudDB.deleteSesi(idSesi);
      }

      return { success: true };
    }

    // ==========================================
    // 3. KATEGORI SAMPAH
    // ==========================================
    getAllKategori() {
      return this._get('tb_kategori_sampah') || [];
    }

    getKategoriById(idKat) {
      const list = this.getAllKategori();
      return list.find(k => k.id_kategori === Number(idKat));
    }

    // ==========================================
    // 4. BANK ITEM SAMPAH 3D (CRUD)
    // ==========================================
    getAllItems() {
      const items = this._get('tb_item_sampah') || [];
      const categories = this.getAllKategori();
      return items.map(item => {
        const cat = categories.find(c => c.id_kategori === item.id_kategori) || { nama_kategori: 'Umum' };
        // Map string key for 3D logic
        let catKey = 'organik';
        if (item.id_kategori === 2) catKey = 'anorganik';
        else if (item.id_kategori === 3) catKey = 'b3';
        else if (item.id_kategori === 4) catKey = 'daurulang';

        return {
          ...item,
          category: catKey,
          categoryName: cat.nama_kategori,
          name: item.nama_item,
          meshType: item.kode_model_3d,
          tip: item.pesan_edukasi_salah
        };
      });
    }

    addItem(data) {
      const items = this._get('tb_item_sampah') || [];
      const newId = items.reduce((max, it) => Math.max(max, it.id_item), this._get('max_item_id') || 16) + 1;
      this._set('max_item_id',newId);

      const newItem = {
        id_item: newId,
        id_kategori: Number(data.id_kategori) || 1,
        nama_item: (data.nama_item || 'Item Sampah').trim(),
        kode_model_3d: data.kode_model_3d || 'gltf_bottle',
        poin_dasar: Number(data.poin_dasar) || 100,
        pesan_edukasi_salah: (data.pesan_edukasi_salah || 'Perhatikan tempat sampah yang sesuai!').trim()
      };

      items.push(newItem);
      this._set('tb_item_sampah', items);
      return newItem;
    }

    updateItem(idItem, data) {
      const items = this._get('tb_item_sampah') || [];
      const item = items.find(it => it.id_item === Number(idItem));
      if (item) {
        if (data.nama_item !== undefined) item.nama_item = data.nama_item.trim();
        if (data.id_kategori !== undefined) item.id_kategori = Number(data.id_kategori);
        if (data.kode_model_3d !== undefined) item.kode_model_3d = data.kode_model_3d;
        if (data.poin_dasar !== undefined) item.poin_dasar = Number(data.poin_dasar);
        if (data.pesan_edukasi_salah !== undefined) item.pesan_edukasi_salah = data.pesan_edukasi_salah.trim();
        this._set('tb_item_sampah', items);
        return item;
      }
      return null;
    }

    deleteItem(idItem) {
      let items = this._get('tb_item_sampah') || [];
      if (items.length <= 4) {
        return { success: false, message: 'Bank Sampah minimal harus memiliki setidaknya 4 item agar game dapat dimainkan!' };
      }
      items = items.filter(it => it.id_item !== Number(idItem));
      this._set('tb_item_sampah', items);
      return { success: true };
    }

    resetItemsToDefault() {
      this._set('tb_item_sampah', SEED_ITEMS);
      return SEED_ITEMS;
    }

    // ==========================================
    // 5. HASIL BERMAIN & LOG PEMILAHAN
    // ==========================================
    saveHasilBermain({ studentName, score, accuracy, maxCombo, statusCertificate = 'belum_klaim', roundLogs = [] }) {
      const activeSesi = this.getActiveSesi();
      if (!activeSesi) return null;
      const idSesi = activeSesi.id_sesi;

      const hasilList = this._get('tb_hasil_bermain') || [];
      const newHasilId = hasilList.reduce((max, h) => Math.max(max, h.id_hasil),this._get('max_hasil_id') || 0)+1;
      if (!this._set('max_hasil_id',newHasilId)) return null;

      const now = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const timeStr = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

      const newHasil = {
        id_hasil: newHasilId,
        id_sesi: idSesi,
        nama_siswa: (studentName || 'Siswa Ciawilor').trim(),
        skor_akhir: Number(score) || 0,
        akurasi_persen: Number(accuracy) || 0,
        max_combo: Number(maxCombo) || 0,
        status_sertifikat: statusCertificate,
        waktu_bermain: timeStr
      };

      hasilList.push(newHasil);
      if (!this._set('tb_hasil_bermain', hasilList)) return null;

      // Simpan rincian log pemilahan per-item
      if (Array.isArray(roundLogs) && roundLogs.length > 0) {
        const logList = this._get('tb_log_pemilahan') || [];
        let curLogId = logList.reduce((max, l) => Math.max(max, l.id_log), 0);

        const items = this.getAllItems();
        roundLogs.forEach(entry => {
          curLogId++;
          const matchedItem = items.find(it => it.id_item === entry.id_item);
          const itemId = entry.id_item;

          let catDipilihId = 1;
          if (entry.id_kategori_dipilih === 'anorganik' || entry.id_kategori_dipilih === 2) catDipilihId = 2;
          else if (entry.id_kategori_dipilih === 'b3' || entry.id_kategori_dipilih === 3) catDipilihId = 3;
          else if (entry.id_kategori_dipilih === 'daurulang' || entry.id_kategori_dipilih === 4) catDipilihId = 4;

          logList.push({
            id_log: curLogId,
            id_hasil: newHasilId,
            id_item: itemId,
            poin: entry.poin,
            nama_item: entry.nama_item || matchedItem?.name,
            id_kategori_benar: entry.id_kategori_benar || matchedItem?.id_kategori,
            pesan_edukasi: entry.pesan_edukasi || matchedItem?.tip,
            id_kategori_dipilih: catDipilihId,
            is_benar: entry.is_benar ? 1 : 0
          });
        });

        if (!this._set('tb_log_pemilahan', logList)) {
          hasilList.pop();
          this._set('tb_hasil_bermain',hasilList);
          return null;
        }
      }

      try {
        if (window.cloudDB && typeof window.cloudDB.syncHasilBermain === 'function') {
          window.cloudDB.syncHasilBermain(newHasil, roundLogs);
        }
      } catch (e) {}

      return newHasil;
    }

    updateCertificateStatus(idHasil) {
      const list = this._get('tb_hasil_bermain') || [];
      const hasil = list.find(h => h.id_hasil === Number(idHasil));
      if (hasil) {
        hasil.status_sertifikat = 'diklaim';
        this._set('tb_hasil_bermain', list);
      }
    }

    getHasilBySesi(idSesi) {
      const list = this._get('tb_hasil_bermain') || [];
      const filtered = list.filter(h => h.id_sesi === Number(idSesi));
      filtered.sort((a, b) => b.skor_akhir - a.skor_akhir);
      return filtered;
    }

    deleteHasilBermain(idHasil) {
      idHasil = Number(idHasil);
      let hasilList = this._get('tb_hasil_bermain') || [];
      const itemToDelete = hasilList.find(h => h.id_hasil === idHasil);
      if (!itemToDelete) return { success: false, message: 'Data hasil bermain tidak ditemukan.' };

      // 1. Remove from tb_hasil_bermain
      hasilList = hasilList.filter(h => h.id_hasil !== idHasil);
      this._set('tb_hasil_bermain', hasilList);

      // 2. Cascade delete from tb_log_pemilahan
      let logs = this._get('tb_log_pemilahan') || [];
      logs = logs.filter(l => l.id_hasil !== idHasil);
      this._set('tb_log_pemilahan', logs);

      // 3. Sync delete to Cloud Supabase
      if (window.cloudDB && typeof window.cloudDB.deleteHasilBermain === 'function') {
        window.cloudDB.deleteHasilBermain(idHasil);
      }

      return { success: true, message: `Data bermain "${itemToDelete.nama_siswa}" berhasil dihapus!` };
    }

    resetHasilBySesi(idSesi) {
      idSesi = Number(idSesi);
      let hasilList = this._get('tb_hasil_bermain') || [];
      const targets = hasilList.filter(h => h.id_sesi === idSesi);
      const targetIds = targets.map(h => h.id_hasil);

      if (targetIds.length === 0) {
        return { success: false, message: 'Belum ada data nilai siswa pada sesi ini untuk dibersihkan.' };
      }

      // 1. Remove from tb_hasil_bermain
      hasilList = hasilList.filter(h => h.id_sesi !== idSesi);
      this._set('tb_hasil_bermain', hasilList);

      // 2. Cascade delete logs
      let logs = this._get('tb_log_pemilahan') || [];
      logs = logs.filter(l => !targetIds.includes(l.id_hasil));
      this._set('tb_log_pemilahan', logs);

      // 3. Sync delete to Cloud Supabase
      if (window.cloudDB && typeof window.cloudDB.resetHasilBySesi === 'function') {
        window.cloudDB.resetHasilBySesi(idSesi);
      }

      return { success: true, message: `Berhasil membersihkan ${targetIds.length} data siswa pada sesi ini!` };
    }

    getLogsByHasilId(idHasil) {
      const logs = this._get('tb_log_pemilahan') || [];
      const items = this.getAllItems();
      const categories = this.getAllKategori();

      return logs
        .filter(l => l.id_hasil === Number(idHasil))
        .map(l => {
          const item = items.find(it => it.id_item === l.id_item) || { nama_item: 'Sampah', pesan_edukasi_salah: '-' };
          const katDipilih = categories.find(c => c.id_kategori === l.id_kategori_dipilih) || { nama_kategori: '-' };
          const katBenar = categories.find(c => c.id_kategori === (l.id_kategori_benar || item.id_kategori)) || { nama_kategori: '-' };

          return {
            ...l,
            nama_item: l.nama_item || item.nama_item,
            kategori_dipilih: katDipilih.nama_kategori,
            kategori_benar: katBenar.nama_kategori,
            pesan_edukasi: l.pesan_edukasi || item.pesan_edukasi_salah
          };
        });
    }

    // ==========================================
    // 6. RAPOR & ANALISIS PEMAHAMAN SISWA
    // ==========================================
    getSesiReportSummary(idSesi) {
      const results = this.getHasilBySesi(idSesi);
      const totalSiswa = results.length;

      if (totalSiswa === 0) {
        return {
          totalSiswa: 0,
          avgScore: 0,
          avgAccuracy: 0,
          mostMistakenItem: { nama_item: 'Belum Ada Data', count: 0, tip: '-' },
          studentList: []
        };
      }

      const totalScore = results.reduce((acc, r) => acc + r.skor_akhir, 0);
      const totalAccuracy = results.reduce((acc, r) => acc + r.akurasi_persen, 0);
      const avgScore = Math.round(totalScore / totalSiswa);
      const avgAccuracy = Math.round(totalAccuracy / totalSiswa);

      // Hitung sampah paling sering salah dipilah dalam sesi ini
      const logs = this._get('tb_log_pemilahan') || [];
      const sesiHasilIds = results.map(r => r.id_hasil);
      const sesiLogs = logs.filter(l => sesiHasilIds.includes(l.id_hasil));
      const wrongLogs = sesiLogs.filter(l => l.is_benar === 0);

      const items = this.getAllItems();
      const counts = new Map();
      let mostMistakenItem = sesiLogs.length
        ? { nama_item:'Semua jawaban tepat!', count:0, tip:'Pertahankan!' }
        : { nama_item:'Belum ada jawaban', count:0, tip:'Belum bisa dinilai.' };
      for (const log of wrongLogs) {
        const item = items.find(it => it.id_item === log.id_item);
        const name = log.nama_item || item?.name || 'Item lama';
        const id = log.id_kategori_benar || item?.id_kategori;
        const key = [log.id_item,id,name].join('/');
        const count = (counts.get(key)||0)+1;
        counts.set(key,count);
        if (count>mostMistakenItem.count) mostMistakenItem = {nama_item:name,count,
          tip:log.pesan_edukasi || item?.tip || '-',categoryName:this.getKategoriById(id)?.nama_kategori};
      }

      const studentList = results.map((r, idx) => {
        let predikat = 'Perlu Bimbingan';
        let predikatClass = 'badge-danger';
        if (r.akurasi_persen >= 80) {
          predikat = 'Sangat Paham';
          predikatClass = 'badge-success';
        } else if (r.akurasi_persen >= 60) {
          predikat = 'Cukup Paham';
          predikatClass = 'badge-warning';
        }

        return {
          ...r,
          rank: idx + 1,
          predikat,
          predikatClass
        };
      });

      return {
        totalSiswa,
        avgScore,
        avgAccuracy,
        mostMistakenItem,
        studentList
      };
    }

    // ==========================================
    // 7. EKSPOR RAPOR KE CSV
    // ==========================================
    exportSesiReportCSV(idSesi) {
      const allSesi = this.getAllSesi();
      const sesi = allSesi.find(s => s.id_sesi === Number(idSesi)) || { nama_kelas: 'Kelas', kode_sesi: 'CIAWI' };
      const report = this.getSesiReportSummary(idSesi);

      if (report.totalSiswa === 0) {
        if (window.uiFeedback) {
          window.uiFeedback.toast('Sesi ini belum memiliki data nilai siswa untuk diekspor!', 'warning');
        } else {
          alert('Sesi ini belum memiliki data nilai siswa untuk diekspor!');
        }
        return;
      }

      const field = value => {
        const text = String(value ?? '').replace(/[\r\n]+/g,' ');
        return '"' + (/^\s*[=+@-]/.test(text) ? "'" : '') + text.replace(/"/g,'""') + '"';
      };
      const rows = [
        ['Rapor Pemilahan Sampah','SIPILAH'],
        ['Kelas',sesi.nama_kelas,'Kode',sesi.kode_sesi,'Tanggal',sesi.tanggal_sesi],
        ['Jumlah giliran',report.totalSiswa,'Rata-rata skor',report.avgScore,'Rata-rata akurasi',report.avgAccuracy+'%'],
        ['Paling sering keliru',report.mostMistakenItem.nama_item,report.mostMistakenItem.count],[],
        ['Peringkat','Nama','Skor','Akurasi','Combo','Predikat','Sertifikat','Waktu'],
        ...report.studentList.map(s=>[s.rank,s.nama_siswa,s.skor_akhir,s.akurasi_persen+'%',s.max_combo,s.predikat,s.status_sertifikat,s.waktu_bermain])
      ];
      const csv = '\uFEFF'+rows.map(row=>row.map(field).join(',')).join('\r\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      const safeKode = sesi.kode_sesi.replace(/[^a-zA-Z0-9_-]/g, '_');
      link.setAttribute('href', url);
      link.setAttribute('download', `Rapor_Pilah_Sampah_${safeKode}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(()=>URL.revokeObjectURL(url),1000);
    }
  }

  // Expose to Global Window
  window.dbStore = new DatabaseStore();
})();
