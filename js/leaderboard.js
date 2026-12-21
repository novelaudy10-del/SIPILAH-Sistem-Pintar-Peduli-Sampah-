/* ==========================================================================
   Leaderboard.js - Papan Skor Sesi Kelas Siswa SD
   Integrasi dbStore & LocalStorage
   Kelompok 05 - SANY (Teknik Informatika UNIKU)
   ========================================================================== */

(function() {
  class LeaderboardManager {
    static getScores() {
      const active = window.dbStore.getActiveSesi();
      if (!active) return [];
      return window.dbStore.getHasilBySesi(active.id_sesi).slice(0,10).map(r=>({
        id:r.id_hasil, name:r.nama_siswa, score:r.skor_akhir,
        accuracy:r.akurasi_persen, dateFormatted:r.waktu_bermain
      }));
    }

    static renderTable(tbodyElement) {
      if (!tbodyElement) return;

      const scores = this.getScores();

      let activeSesiInfo = 'Belum ada sesi aktif';
      if (window.dbStore && typeof window.dbStore.getActiveSesi === 'function') {
        const activeSesi = window.dbStore.getActiveSesi();
        if (activeSesi) {
          activeSesiInfo = `Sesi Aktif: ${activeSesi.nama_kelas} [${activeSesi.kode_sesi}]`;
        }
      }

      const infoContainer = document.getElementById('leaderboard-sesi-badge');
      if (infoContainer) {
        infoContainer.textContent = activeSesiInfo;
      }

      if (scores.length === 0) {
        tbodyElement.innerHTML = `
          <tr>
            <td colspan="4" style="text-align: center; color: #64748b; padding: 24px;">
              Belum ada skor tersimpan pada sesi ini. Majulah menjadi siswa pertama yang bermain! 🚀
            </td>
          </tr>
        `;
        return;
      }

      tbodyElement.innerHTML = scores.map((item, index) => {
        let medal = `#${index + 1}`;
        if (index === 0) medal = '🥇';
        else if (index === 1) medal = '🥈';
        else if (index === 2) medal = '🥉';

        return `
          <tr>
            <td><strong style="font-size: 1.1rem;">${medal}</strong></td>
            <td><strong>${escapeText(item.name)}</strong></td>
            <td><span style="color: #10b981; font-weight: 700;">${item.score.toLocaleString('id-ID')} PTS</span></td>
            <td><small style="color: #64748b;">${escapeText(item.dateFormatted)}</small></td>
          </tr>
        `;
      }).join('');
    }
  }

  window.LeaderboardManager = LeaderboardManager;
})();
