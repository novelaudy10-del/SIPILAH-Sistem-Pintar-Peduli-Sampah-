/* ==========================================================================
   App.js - Main Application Controller
   Arena, narration, results and optional classroom photo
   ========================================================================== */

(function() {
  class AppController {
    constructor() {
      this.currentScreen = 'screen-menu';
      this.lastResultData = null;
      this.mediaStream = null;
      this.photoRequest = 0;
      this.capturedPhotoImg = null;
      document.getElementById('canvas-container').hidden = true;
      this.initScene();
      this.initEduSlides();
      this.initUIEvents();
      this.initCameraEvents();
      this.startAnimationLoop();
    }

    initScene() {
      this.parkScene = new window.ParkScene3D('canvas-container');

      this.gameEngine = new window.GameEngine3D(
        this.parkScene,
        (score, combo, lives) => this.updateHUD(score, combo, lives),
        (itemData, correct, callback) => this.showAnswerFeedback(itemData, correct, callback),
        (resultData) => this.handleGameOver(resultData)
      );
    }

    initEduSlides() {
      const start = practice => {
        this.showScreen('screen-game');
        this.gameEngine.startGame(practice);
      };
      this.eduController = new window.EduSlidesController(start, () => this.showScreen('screen-menu'));
      document.getElementById('listen-menu').onclick = () => voice.say('menu');
      document.getElementById('btn-practice').onclick = () => start(true);
    }

    initUIEvents() {
      document.querySelectorAll('#listen-menu,#listen-lesson,#listen-item,#listen-feedback').forEach(button=>{
        button.addEventListener('click',()=>{
          if (audioSystem.muted) document.getElementById('btn-toggle-sound').click();
        },true);
      });
      const unlockAudio = () => {
        if (window.audioSystem) window.audioSystem.init();
        window.removeEventListener('click', unlockAudio);
        window.removeEventListener('touchstart', unlockAudio);
      };
      window.addEventListener('click', unlockAudio);
      window.addEventListener('touchstart', unlockAudio);

      // Menu Buttons
      const startBtn = document.getElementById('btn-start-game');
      if (startBtn) {
        startBtn.addEventListener('click', () => {
          this.showScreen('screen-edu');
          this.eduController.reset();
        });
      }

      const openEduBtn = document.getElementById('btn-open-edu');
      if (openEduBtn) {
        openEduBtn.addEventListener('click', () => {
          this.showScreen('screen-edu');
          this.eduController.reset();
        });
      }

      const openLeaderboardBtn = document.getElementById('btn-open-leaderboard');
      if (openLeaderboardBtn) {
        openLeaderboardBtn.addEventListener('click', () => {
          this.showLeaderboardModal();
        });
      }

      // HUD Buttons
      const toggleSoundBtn = document.getElementById('btn-toggle-sound');
      if (toggleSoundBtn) {
        toggleSoundBtn.addEventListener('click', () => {
          if (window.audioSystem) {
            const isMuted = window.audioSystem.toggleMute();
            document.querySelectorAll('#listen-menu,#listen-lesson,#listen-item,#listen-feedback').forEach(button=>{
              button.querySelector('i').className = isMuted ? 'fa-solid fa-volume-xmark' : 'fa-solid fa-volume-high';
            });
            if (isMuted) voice.stop(); else this.gameEngine.repeat();
            const soundIcon = document.getElementById('sound-icon');
            if (soundIcon) {
              soundIcon.className = isMuted ? 'fa-solid fa-volume-xmark text-red' : 'fa-solid fa-volume-high';
            }
          }
        });
      }

      const homeFromHudBtn = document.getElementById('btn-home-from-hud');
      if (homeFromHudBtn) {
        homeFromHudBtn.addEventListener('click', async () => {
          this.gameEngine.paused = true;
          voice.stop();
          let ok = true;
          if (window.uiFeedback) {
            ok = await window.uiFeedback.confirm({
              title: 'Kembali ke Menu Utama?',
              message: 'Permainan yang sedang berjalan akan direset. Apakah kamu yakin ingin kembali ke Menu Utama?',
              confirmText: 'Ya, Kembali',
              cancelText: 'Lanjut Main',
              type: 'warning'
            });
          } else {
            ok = confirm('Apakah kamu yakin ingin kembali ke Menu Utama? Game akan direset.');
          }
          if (!ok) {
            this.gameEngine.lastTick = performance.now();
            this.gameEngine.paused = false;
            this.gameEngine.repeat();
          }
          if (ok) {
            this.stopCamera();
            this.showScreen('screen-menu');
          }
        });
      }

      const closeFeedbackBtn = document.getElementById('btn-close-feedback');
      if (closeFeedbackBtn) {
        const handleCloseFeedback = (e) => {
          if (e) e.stopPropagation();
          const modal = document.getElementById('edu-feedback-modal');
          if (modal) modal.classList.add('hidden');
          if (this.pendingFeedbackCallback) {
            const cb = this.pendingFeedbackCallback;
            this.pendingFeedbackCallback = null;
            try { cb(); } catch (err) {}
          }
        };
        closeFeedbackBtn.addEventListener('click', handleCloseFeedback);

      }

      // Game Over Buttons
      const restartBtn = document.getElementById('btn-restart-game');
      if (restartBtn) {
        restartBtn.addEventListener('click', () => {
          this.stopCamera();
          this.showScreen('screen-game');
          this.gameEngine.startGame(this.lastResultData.practice);
        });
      }

      const viewLeaderboardBtn = document.getElementById('btn-view-leaderboard');
      if (viewLeaderboardBtn) {
        viewLeaderboardBtn.addEventListener('click', () => {
          this.showLeaderboardModal();
        });
      }

      const claimCertBtn = document.getElementById('btn-claim-certificate');
      if (claimCertBtn) {
        claimCertBtn.addEventListener('click', () => {
          this.handleClaimCertificate();
        });
      }

      const homeFromGameoverBtn = document.getElementById('btn-home-from-gameover');
      if (homeFromGameoverBtn) {
        homeFromGameoverBtn.addEventListener('click', () => {
          this.stopCamera();
          this.showScreen('screen-menu');
        });
      }

      // Modal Close Buttons
      const closeCertBtn = document.getElementById('btn-close-cert');
      if (closeCertBtn) {
        closeCertBtn.addEventListener('click', () => {
          document.getElementById('modal-certificate').classList.add('hidden');
        });
      }

      const closeLeaderboardBtn = document.getElementById('btn-close-leaderboard');
      if (closeLeaderboardBtn) {
        closeLeaderboardBtn.addEventListener('click', () => {
          document.getElementById('modal-leaderboard').classList.add('hidden');
        });
      }
    }

    initCameraEvents() {
      const startCamBtn = document.getElementById('btn-start-camera');
      const captureBtn = document.getElementById('btn-capture-photo');
      const retakeBtn = document.getElementById('btn-retake-photo');
      const photoFileInput = document.getElementById('input-photo-file');

      if (startCamBtn) {
        startCamBtn.addEventListener('click', () => this.startCamera());
      }
      if (captureBtn) {
        captureBtn.addEventListener('click', () => this.capturePhoto());
      }
      if (retakeBtn) {
        retakeBtn.addEventListener('click', () => this.startCamera());
      }
      if (photoFileInput) {
        photoFileInput.addEventListener('change', (e) => this.handleFileUpload(e));
      }
    }

    startCamera() {
      const video = document.getElementById('webcam-video');
      const previewImg = document.getElementById('photo-preview');
      const placeholder = document.getElementById('camera-placeholder');
      const startCamBtn = document.getElementById('btn-start-camera');
      const captureBtn = document.getElementById('btn-capture-photo');
      const retakeBtn = document.getElementById('btn-retake-photo');

      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert('Browser kamu belum mendukung akses Kamera Webcam secara langsung. Silakan gunakan tombol Unggah Foto.');
        return;
      }

      const request = ++this.photoRequest;
      navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
          if (request !== this.photoRequest) {
            stream.getTracks().forEach(track => track.stop());
            return;
          }
          this.mediaStream = stream;
          if (video) {
            video.srcObject = stream;
            video.onloadedmetadata = () => {
              video.play().catch(e => console.warn('Video play error:', e));
            };
            video.play().catch(e => console.warn('Video play error:', e));
            video.classList.remove('hidden');
          }
          if (previewImg) previewImg.classList.add('hidden');
          if (placeholder) placeholder.classList.add('hidden');
          if (startCamBtn) startCamBtn.classList.add('hidden');
          if (captureBtn) captureBtn.classList.remove('hidden');
          if (retakeBtn) retakeBtn.classList.add('hidden');
        })
        .catch(err => {
          console.warn('Camera access error:', err);
          alert('Akses kamera ditolak atau tidak ditemukan. Kamu bisa mengunggah file foto dari HP/Laptop dengan tombol "Unggah Foto".');
        });
    }

    capturePhoto() {
      const video = document.getElementById('webcam-video');
      const photoCanvas = document.getElementById('photo-canvas');
      const previewImg = document.getElementById('photo-preview');
      const captureBtn = document.getElementById('btn-capture-photo');
      const retakeBtn = document.getElementById('btn-retake-photo');

      if (!video || !photoCanvas) return;

      if (!video.videoWidth) return;
      const request = ++this.photoRequest;
      const size = 300;
      photoCanvas.width = size;
      photoCanvas.height = size;
      const ctx = photoCanvas.getContext('2d');

      const vWidth = video.videoWidth || 640;
      const vHeight = video.videoHeight || 480;

      // Crop video stream into square aspect
      const minDim = Math.min(vWidth, vHeight);
      const startX = (vWidth - minDim) / 2;
      const startY = (vHeight - minDim) / 2;

      ctx.drawImage(video, startX, startY, minDim, minDim, 0, 0, size, size);

      const dataUrl = photoCanvas.toDataURL('image/png');
      const img = new Image();
      img.src = dataUrl;
      img.onload = () => {
        if (request !== this.photoRequest) return;
        this.capturedPhotoImg = img;
        if (previewImg) {
          previewImg.src = dataUrl;
          previewImg.classList.remove('hidden');
        }
        video.classList.add('hidden');
        this.stopCamera();

        if (captureBtn) captureBtn.classList.add('hidden');
        if (retakeBtn) retakeBtn.classList.remove('hidden');
      };
    }

    handleFileUpload(event) {
      const file = event.target.files[0];
      if (!file) return;

      if (!file.type.startsWith('image/') || file.size > 6 * 1024 * 1024) {
        uiFeedback.toast('Pilih gambar berukuran maksimal 6 MB.', 'warning');
        return;
      }
      this.stopCamera();
      const request = ++this.photoRequest;
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target.result;
        const img = new Image();
        img.src = dataUrl;
        img.onload = () => {
          if (request !== this.photoRequest) return;
          this.capturedPhotoImg = img;

          const previewImg = document.getElementById('photo-preview');
          const video = document.getElementById('webcam-video');
          const placeholder = document.getElementById('camera-placeholder');
          const startCamBtn = document.getElementById('btn-start-camera');
          const captureBtn = document.getElementById('btn-capture-photo');
          const retakeBtn = document.getElementById('btn-retake-photo');

          if (previewImg) {
            previewImg.src = dataUrl;
            previewImg.classList.remove('hidden');
          }
          if (video) video.classList.add('hidden');
          if (placeholder) placeholder.classList.add('hidden');
          if (startCamBtn) startCamBtn.classList.add('hidden');
          if (captureBtn) captureBtn.classList.add('hidden');
          if (retakeBtn) retakeBtn.classList.remove('hidden');
        };
      };
      reader.readAsDataURL(file);
    }

    stopCamera() {
      this.photoRequest++;
      document.getElementById('webcam-video').srcObject = null;
      if (this.mediaStream) {
        this.mediaStream.getTracks().forEach(track => track.stop());
        this.mediaStream = null;
      }
    }

    showScreen(screenId) {
      voice.stop();
      if (this.currentScreen === 'screen-game') this.gameEngine.stop();
      if (this.currentScreen === 'screen-gameover') {
        this.stopCamera();
        this.capturedPhotoImg = null;
        for (const id of ['input-student-name','input-photo-file']) document.getElementById(id).value = '';
        document.getElementById('photo-preview').removeAttribute('src');
        for (const id of ['photo-preview','webcam-video','btn-capture-photo','btn-retake-photo']) document.getElementById(id).classList.add('hidden');
        for (const id of ['camera-placeholder','btn-start-camera']) document.getElementById(id).classList.remove('hidden');
        for (const id of ['photo-canvas','certificate-canvas']) {
          const canvas = document.getElementById(id);
          canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height);
        }
        document.getElementById('btn-download-cert').onclick = null;
      }
      document.getElementById('canvas-container').hidden = screenId !== 'screen-game';
      const screens = document.querySelectorAll('.screen');
      screens.forEach(s => s.classList.add('hidden'));

      const targetScreen = document.getElementById(screenId);
      if (targetScreen) targetScreen.classList.remove('hidden');

      this.currentScreen = screenId;
    }

    updateHUD(score, combo, lives) {
      const scoreEl = document.getElementById('hud-score');
      if (scoreEl) scoreEl.textContent = score.toLocaleString('id-ID');

      const comboBadge = document.getElementById('hud-combo-badge');
      const comboText = document.getElementById('hud-combo-text');
      if (combo > 1) {
        if (comboBadge) comboBadge.classList.remove('hidden');
        if (comboText) comboText.textContent = `COMBO x${combo}`;
      } else {
        if (comboBadge) comboBadge.classList.add('hidden');
      }

      const livesEl = document.getElementById('hud-lives');
      if (livesEl) {
        let heartsHTML = '';
        for (let i = 0; i < 3; i++) {
          if (i < lives) {
            heartsHTML += `<i class="fa-solid fa-heart text-red"></i>`;
          } else {
            heartsHTML += `<i class="fa-regular fa-heart text-muted"></i>`;
          }
        }
        livesEl.innerHTML = heartsHTML;
      }
    }

    showAnswerFeedback(item, correct, callback) {
      this.pendingFeedbackCallback = callback;
      const modal = document.getElementById('edu-feedback-modal');
      const bin = lessons.bins[item.id_kategori - 1];
      const safety = item.category === 'b3' ? lessons.safety : '';
      modal.querySelector('h3').textContent = correct ? 'Tepat sekali!' : 'Yuk, ingat bersama!';
      modal.querySelector('.feedback-header').classList.toggle('right-answer',correct);
      document.getElementById('feedback-item-info').textContent = item.name + ' → ' + bin;
      document.getElementById('feedback-tip-text').textContent = item.tip + ' ' + safety;
      const speak = () => voice.say(correct ? 'good' : 'again',voice.item(item),'bin'+item.id_kategori,
        voice.item(item,true),...(safety?['safety']:[]),'next');
      document.getElementById('listen-feedback').onclick = speak;
      modal.classList.remove('hidden');
      document.getElementById('btn-close-feedback').focus();
      speak();
    }

    handleGameOver(resultData) {
      this.lastResultData = resultData;
      this.saved = false;
      const canSave = !resultData.practice && !!resultData.session;
      document.getElementById('input-student-name').disabled = false;
      document.getElementById('btn-claim-certificate').innerHTML = '<i class="fa-solid fa-certificate"></i> Simpan Skor &amp; Buat Sertifikat';
      document.querySelectorAll('.photo-capture-box,.name-entry-box,#btn-claim-certificate,.gameover-sesi-hint').forEach(el => el.hidden = !canSave);
      const count = resultData.roundLogs.filter(log=>log.is_benar).length;
      document.getElementById('result-title').textContent = resultData.practice ? 'Latihan selesai!' : 'Giliranmu selesai!';
      document.querySelector('.result-subtext').textContent = count+' dari '+resultData.roundLogs.length+' benda tepat. '+(canSave?'Simpan dengan nama panggilanmu.':'Hasil ini tidak masuk papan skor kelas.');

      const resScore = document.getElementById('res-score');
      const resAcc = document.getElementById('res-accuracy');
      const resCombo = document.getElementById('res-maxcombo');

      if (resScore) resScore.textContent = resultData.score.toLocaleString('id-ID');
      if (resAcc) resAcc.textContent = `${resultData.accuracy}%`;
      if (resCombo) resCombo.textContent = `x${resultData.maxCombo}`;

      if (window.teacherDashboard && typeof window.teacherDashboard.updateActiveSesiBadges === 'function') {
        window.teacherDashboard.updateActiveSesiBadges();
      }

      this.showScreen('screen-gameover');
      audioSystem.playFanfare();
      if (resultData.practice) voice.say('done');
      else if (canSave) voice.say('end');
    }

    handleClaimCertificate() {
      const nameInput = document.getElementById('input-student-name');
      const studentName = nameInput ? nameInput.value.trim() : '';

      if (!studentName) {
        if (window.uiFeedback) {
          window.uiFeedback.toast('Mohon masukkan nama panggilanmu terlebih dahulu!', 'warning');
        } else {
          alert('Mohon masukkan nama panggilanmu terlebih dahulu untuk dicatat di Rapor Kelas & dicetak di sertifikat!');
        }
        if (nameInput) nameInput.focus();
        return;
      }

      if (this.saved) {
        document.getElementById('modal-certificate').classList.remove('hidden');
        return;
      }
      const result = this.lastResultData;
      const active = window.dbStore.getActiveSesi();
      if (result.practice || !active || active.id_sesi !== result.session?.id_sesi || active.kode_sesi !== result.session.kode_sesi) {
        uiFeedback.toast('Sesi telah berubah. Nilai tidak dicatat ke kelas lain.', 'warning');
        return;
      }
      const activeSesiInfo = active.nama_kelas+' ['+active.kode_sesi+']';
      const saved = window.dbStore.saveHasilBermain({ studentName, score: result.score,
        accuracy: result.accuracy, maxCombo: result.maxCombo, statusCertificate:'diklaim', roundLogs: result.roundLogs });
      if (!saved) {
        uiFeedback.toast('Nilai belum tersimpan. Periksa penyimpanan peramban.', 'warning');
        return;
      }
      this.saved = true;
      this.stopCamera();
      nameInput.disabled = true;
      document.querySelector('.photo-capture-box').hidden = true;
      document.getElementById('btn-claim-certificate').textContent = 'Buka Sertifikat';
      const canvas = document.getElementById('certificate-canvas');
      if (window.CertificateGenerator) {
        window.CertificateGenerator.drawCertificate(
          canvas,
          studentName,
          this.lastResultData ? this.lastResultData.score : 0,
          this.lastResultData ? this.lastResultData.accuracy : 0,
          this.capturedPhotoImg,
          activeSesiInfo
        );
      }

      const downloadBtn = document.getElementById('btn-download-cert');
      if (downloadBtn) {
        downloadBtn.onclick = () => {
          if (window.CertificateGenerator) {
            window.CertificateGenerator.downloadCertificate(canvas, studentName);
          }
        };
      }

      document.getElementById('modal-leaderboard').classList.add('hidden');
      document.getElementById('modal-certificate').classList.remove('hidden');
    }

    showLeaderboardModal() {
      const tbody = document.getElementById('leaderboard-tbody');
      if (window.LeaderboardManager) {
        window.LeaderboardManager.renderTable(tbody);
      }
      document.getElementById('modal-certificate').classList.add('hidden');
      document.getElementById('modal-leaderboard').classList.remove('hidden');
    }

    startAnimationLoop() {
      let lastTime = performance.now();
      const animate = (now) => {
        requestAnimationFrame(animate);

        const delta = Math.min((now - lastTime) / 1000, 0.1) || 0.016;
        lastTime = now;
        if (this.currentScreen !== 'screen-game') return;

        try {
          if (this.gameEngine && typeof this.gameEngine.updateAnimation === 'function') {
            this.gameEngine.updateAnimation(delta);
          }
        } catch (e) {
          console.warn('Game engine animation update error:', e);
        }

        try {
          if (this.parkScene) {
            this.parkScene.render();
          }
        } catch (e) {
          console.warn('Park scene render error:', e);
        }
      };
      animate(performance.now());
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.appInstance = new AppController();
  });
})();
