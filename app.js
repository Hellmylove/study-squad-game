(() => {
  "use strict";

  const RECOVERY_BANK = {
    misi1: [
      {
        prompt: "Pemulihan 1 (Visual): Tahap memori yang menangkap rangsangan sesaat dari pancaindra disebut...",
        options: ["Memori sensorik", "Memori kerja", "Memori jangka panjang"],
        correct: 0,
        feedback: "Tepat! Memori sensorik menangkap rangsangan sesaat sebelum diseleksi oleh perhatian."
      },
      {
        prompt: "Pemulihan 2 (Visual): Mengapa kode warna dipakai pada diagram alur memori?",
        options: [
          "Agar membedakan peran dan kapasitas tiap tahap memori secara cepat",
          "Agar tidak perlu membaca penjelasan sama sekali",
          "Untuk menggantikan latihan mengingat"
        ],
        correct: 0,
        feedback: "Benar! Kode warna membantu perhatian fokus pada perbedaan tiap tahap."
      }
    ],
    misi2: [
      {
        prompt: "Pemulihan 1 (Auditori): Apa contoh penerapan chunking?",
        options: [
          "Membaca nomor 081234567890 sebagai 0812-3456-7890",
          "Menghafal 12 angka satu per satu tanpa jeda",
          "Mendengarkan rekaman sambil tidur"
        ],
        correct: 0,
        feedback: "Tepat! Mengelompokkan angka menjadi beberapa unit bermakna meringankan memori kerja."
      },
      {
        prompt: "Pemulihan 2 (Auditori): Mengapa menjelaskan ulang dengan kata-kata sendiri efektif?",
        options: [
          "Karena membantu memeriksa apakah kita benar-benar paham",
          "Karena memaksa kita menghafal kata per kata dari buku",
          "Karena hanya cocok untuk orang tipe auditori"
        ],
        correct: 0,
        feedback: "Benar! Menjelaskan ulang menguji pemahaman aktif."
      }
    ],
    misi3: [
      {
        prompt: "Pemulihan 1 (Kinestetik): Apa langkah setelah menutup catatan saat latihan mengingat?",
        options: [
          "Menulis atau mengucapkan ulang yang diingat, lalu memeriksa dan mengoreksi",
          "Langsung menutup buku dan tidak memeriksanya lagi",
          "Menyalin ulang catatan sambil terus melihat buku"
        ],
        correct: 0,
        feedback: "Tepat! Menarik informasi lalu mengecek kesalahan memperkuat ingatan."
      },
      {
        prompt: "Pemulihan 2 (Kinestetik): Kapan pengulangan latihan mengingat paling efektif dilakukan?",
        options: [
          "Berjarak dalam beberapa hari (spaced practice)",
          "Sekali saja semalam sebelum ujian",
          "Tanpa pernah mengecek jawaban"
        ],
        correct: 0,
        feedback: "Benar! Belajar berjarak jauh lebih efektif daripada sistem kebut semalam."
      }
    ],
    misi4: [
      {
        prompt: "Pemulihan 1 (Kombinasi): Menurut penelitian (Pashler dkk., 2008), pendekatan belajar yang lebih didukung bukti adalah...",
        options: [
          "Memilih dan menggabungkan strategi sesuai jenis materi dan tugas",
          "Hanya memakai satu gaya belajar sesuai tes kepribadian",
          "Menghindari gambar jika merasa tipe auditori"
        ],
        correct: 0,
        feedback: "Tepat! Strategi belajar bersifat fleksibel dan disesuaikan dengan tugas."
      },
      {
        prompt: "Pemulihan 2 (Kombinasi): Untuk materi anatomi yang banyak istilah dan gambar bagian tubuh, kombinasi terbaik adalah...",
        options: [
          "Diagram berlabel warna + flashcard + latihan mengingat berjarak",
          "Hanya membaca teks panjang berulang-ulang",
          "Menunggu tahu gaya belajar tetap terlebih dahulu"
        ],
        correct: 0,
        feedback: "Benar! Menggabungkan jalur visual, verbal, dan praktik sangat membantu."
      }
    ]
  };

  const MISSION_THEMES = {
    misi1: {
      img: "assets/backdrop_misi1_menara.png",
      keyImg: "assets/kunci_visual.png",
      title: "Pos 1: Menara Peta",
      subtitle: "Jalur Visual • Diagram Alur Memori & Kode Warna"
    },
    misi2: {
      img: "assets/backdrop_misi2_radio.png",
      keyImg: "assets/kunci_auditori.png",
      title: "Pos 2: Radio Rahasia",
      subtitle: "Jalur Auditori • Chunking & Penjelasan Ulang"
    },
    misi3: {
      img: "assets/backdrop_misi3_bengkel.png",
      keyImg: "assets/kunci_kinestetik.png",
      title: "Pos 3: Bengkel Praktik",
      subtitle: "Jalur Kinestetik • Latihan Mengingat & Aksi Fisik"
    },
    misi4: {
      img: "assets/backdrop_misi4_strategi.png",
      keyImg: "assets/kunci_kombinasi.png",
      title: "Pos 4: Ruang Strategi",
      subtitle: "Jalur Kombinasi • Memilih & Menggabungkan Strategi"
    }
  };

  function missionBannerHtml(missionKey) {
    const t = MISSION_THEMES[missionKey];
    if (!t) return "";
    return `
      <div class="mission-scene-banner">
        <img src="${t.img}" alt="${escapeHtml(t.title)}" />
        <div class="mission-scene-content">
          <img src="${t.keyImg}" alt="" style="position:static;width:44px;height:44px;object-fit:contain;" />
          <div>
            <h3>${escapeHtml(t.title)}</h3>
            <small>${escapeHtml(t.subtitle)}</small>
          </div>
        </div>
      </div>
    `;
  }

  const AUDIO_SCRIPT =
    "Selamat datang, Agen. Ini transmisi rahasia pos dua. " +
    "Memori kerja kita hanya mampu menampung sedikit informasi dalam satu waktu. " +
    "Karena itu, kita bisa memakai chunking, yaitu mengelompokkan informasi menjadi unit yang bermakna. " +
    "Contohnya, nomor telepon dibaca per kelompok angka, bukan satu per satu. " +
    "Strategi lain adalah menjelaskan ulang materi dengan kata-kata sendiri untuk memeriksa apakah kita benar-benar paham. " +
    "Transmisi selesai.";

  const state = {
    squadName: "Skuad Alfa",
    mode: "full", // "full" | "demo"
    useTimer: true,
    usePowerUps: true,
    soundEnabled: true,
    codeWord: "CHUNK30",
    score: 0,
    keys: { visual: false, auditori: false, kinestetik: false, kombinasi: false },
    powerUps: { double: 1, eliminate: 1, time: 1 },
    doubleActive: false,
    missionStats: {
      misi1: { name: "1. Menara Peta (Visual)", correct: 0, total: 0, recovered: false },
      misi2: { name: "2. Radio Rahasia (Auditori)", correct: 0, total: 0, recovered: false },
      misi3: { name: "3. Bengkel Praktik (Kinestetik)", correct: 0, total: 0, recovered: false },
      misi4: { name: "4. Ruang Strategi (Kombinasi)", correct: 0, total: 0, recovered: false }
    },
    polls: {
      initialHabit: "-",
      audioSelfCheck: "-",
      finalHelpful: "-",
      finalPlan: "-"
    },
    currentView: "start",
    stepIndex: 0,
    timerId: null,
    timeLeft: 0,
    uploadedAudioUrl: null,
    activeWrongIndices: []
  };

  // DOM refs
  const stage = document.getElementById("stage");
  const hudSquadName = document.getElementById("hudSquadName");
  const hudMissionLabel = document.getElementById("hudMissionLabel");
  const hudScore = document.getElementById("hudScore");
  const hudTimer = document.getElementById("hudTimer");
  const hudTimerBox = document.getElementById("hudTimerBox");
  const progressBar = document.getElementById("missionProgressBar");
  const powerupBar = document.getElementById("powerupBar");
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalCard = document.getElementById("modalCard");
  const facilitatorBackdrop = document.getElementById("facilitatorBackdrop");

  // Web Audio sound effects (zero external dependencies)
  let audioCtx = null;
  function playTone(type) {
    if (!state.soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      const now = audioCtx.currentTime;
      const playNote = (freq, start, dur, wave = "sine", gainVal = 0.12) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(gainVal, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + dur);
      };
      if (type === "ok") {
        playNote(523.25, now, 0.12);
        playNote(659.25, now + 0.1, 0.18);
      } else if (type === "bad") {
        playNote(240, now, 0.16, "triangle");
        playNote(190, now + 0.12, 0.22, "triangle");
      } else if (type === "unlock") {
        playNote(523.25, now, 0.12);
        playNote(659.25, now + 0.1, 0.12);
        playNote(783.99, now + 0.2, 0.14);
        playNote(1046.5, now + 0.32, 0.35);
      } else if (type === "perfect") {
        playNote(523.25, now, 0.11, "triangle", 0.14);
        playNote(659.25, now + 0.09, 0.11, "triangle", 0.14);
        playNote(783.99, now + 0.18, 0.11, "triangle", 0.14);
        playNote(1046.5, now + 0.27, 0.16, "sine", 0.16);
        playNote(1318.5, now + 0.4, 0.42, "sine", 0.15);
      }
    } catch (_) {
      // Ignore audio errors on restricted environments
    }
  }

  function triggerPerfectLevelEffect(keySlug) {
    // Pulse the unlocked key pill in HUD
    const keyElMap = {
      visual: "keyVisual",
      auditori: "keyAuditori",
      kinestetik: "keyKinestetik",
      kombinasi: "keyKombinasi"
    };
    const keyEl = document.getElementById(keyElMap[keySlug]);
    if (keyEl) {
      keyEl.classList.remove("just-unlocked");
      void keyEl.offsetWidth;
      keyEl.classList.add("just-unlocked");
    }

    // Spawn celebratory canvas confetti & neon sparks
    const canvas = document.createElement("canvas");
    canvas.className = "fx-canvas";
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      canvas.remove();
      return;
    }

    const palette = ["#38bdf8", "#facc15", "#4ade80", "#c084fc", "#fb923c", "#ffffff"];
    const particles = Array.from({ length: 120 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 120 + (Math.random() - 0.5) * 0.4;
      const speed = 4 + Math.random() * 9;
      return {
        x: canvas.width * (0.25 + Math.random() * 0.5),
        y: canvas.height * 0.38,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.5,
        size: 5 + Math.random() * 6,
        color: palette[i % palette.length],
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.25,
        shape: i % 3 === 0 ? "circle" : "rect",
        alpha: 1
      };
    });

    let frame = 0;
    const render = () => {
      frame += 1;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.22; // gravity
        p.vx *= 0.985;
        p.rot += p.vRot;
        if (frame > 75) p.alpha -= 0.025;
        if (p.alpha > 0 && p.y < canvas.height + 40) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          if (p.shape === "circle") {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.55, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.65);
          }
          ctx.restore();
        }
      });
      if (alive && frame < 150) {
        requestAnimationFrame(render);
      } else {
        canvas.remove();
      }
    };
    requestAnimationFrame(render);
  }

  function stopTimer() {
    state.activeWrongIndices = [];
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    hudTimer.textContent = "--";
    hudTimerBox.classList.remove("warning");
  }

  function startTimer(seconds, onTimeout) {
    stopTimer();
    if (!state.useTimer || !seconds) return;
    state.timeLeft = seconds;
    hudTimer.textContent = `${state.timeLeft}d`;
    state.timerId = setInterval(() => {
      state.timeLeft -= 1;
      hudTimer.textContent = `${Math.max(0, state.timeLeft)}d`;
      if (state.timeLeft <= 10) hudTimerBox.classList.add("warning");
      if (state.timeLeft <= 0) {
        stopTimer();
        if (typeof onTimeout === "function") onTimeout();
      }
    }, 1000);
  }

  function updateHUD(label, progressPct) {
    hudSquadName.textContent = `Skuad: ${state.squadName}`;
    hudMissionLabel.textContent = label;
    hudScore.textContent = String(state.score);
    progressBar.style.width = `${progressPct}%`;

    document.getElementById("keyVisual").className = `key-pill ${state.keys.visual ? "unlocked" : "locked"}`;
    document.getElementById("keyAuditori").className = `key-pill ${state.keys.auditori ? "unlocked" : "locked"}`;
    document.getElementById("keyKinestetik").className = `key-pill ${state.keys.kinestetik ? "unlocked" : "locked"}`;
    document.getElementById("keyKombinasi").className = `key-pill ${state.keys.kombinasi ? "unlocked" : "locked"}`;

    const showPU = state.usePowerUps && ["misi1", "misi2", "misi3", "misi4"].includes(state.currentView);
    powerupBar.classList.toggle("hidden", !showPU);
    document.getElementById("puDoubleLeft").textContent = state.powerUps.double;
    document.getElementById("puEliminateLeft").textContent = state.powerUps.eliminate;
    document.getElementById("puTimeLeft").textContent = state.powerUps.time;
    const puDoubleBtn = document.getElementById("puDouble");
    puDoubleBtn.disabled = state.powerUps.double <= 0 || state.doubleActive;
    puDoubleBtn.classList.toggle("active", state.doubleActive);
    document.getElementById("puEliminate").disabled =
      state.powerUps.eliminate <= 0 ||
      state.activeWrongIndices.length === 0 ||
      !document.querySelector(".option-btn");
    document.getElementById("puTime").disabled = state.powerUps.time <= 0 || !state.useTimer || !state.timerId;
  }

  function awardPoints(basePoints) {
    const mult = state.doubleActive ? 2 : 1;
    state.doubleActive = false;
    const pts = basePoints * mult;
    state.score += pts;
    hudScore.textContent = String(state.score);
    return pts;
  }

  function showModal({ title, bodyHtml, okText = "Lanjutkan", onClose, tone = "info", perfect = false }) {
    stopTimer();
    modalCard.className = `modal-card${perfect ? " perfect-card" : ""}`;
    modalCard.innerHTML = `
      <span class="tag ${tone === "ok" ? "kinestetik" : tone === "warn" ? "kombinasi" : "visual"}">${title}</span>
      <div>${bodyHtml}</div>
      <div class="actions-row">
        <button class="btn-primary" id="modalOkBtn">${okText}</button>
      </div>
    `;
    modalBackdrop.classList.remove("hidden");
    document.getElementById("modalOkBtn").onclick = () => {
      modalBackdrop.classList.add("hidden");
      if (typeof onClose === "function") onClose();
    };
  }

  function recordResult(missionKey, isCorrect) {
    const m = state.missionStats[missionKey];
    m.total += 1;
    if (isCorrect) m.correct += 1;
  }

  // ==================== VIEW 0: START SCREEN ====================
  function renderStart() {
    state.currentView = "start";
    stopTimer();
    updateHUD("Persiapan Misi", 0);

    stage.innerHTML = `
      <div class="hero-grid">
        <div>
          <span class="tag">Game Misi Tim • Psikologi Pendidikan</span>
          <h2>Study Squad: Operasi Brankas Strategi</h2>
          <p>
            Selamat datang di <strong>Agensi Belajar</strong>! Skuadmu ditugaskan membuka
            <strong>Brankas Strategi</strong> yang berisi <em>Cetak Biru Belajar Efektif</em>.
            Kumpulkan <strong>4 Kunci</strong> dari jalur Visual, Auditori, Kinestetik, dan Kombinasi.
          </p>
          <div class="setup-card">
            <div class="terminal-header">
              <span>TERMINAL REGISTRASI SKUAD</span>
              <span class="status-live"><span class="status-dot"></span> SIAP MISI</span>
            </div>
            <div class="form-row">
              <label for="inputSquadName">Callsign / Nama Skuad:</label>
              <div class="input-icon-wrap">
                <span class="input-prefix"><span class="icon-badge asset-badge"><img src="assets/icons/icon_squad_shield.png" alt="" /></span></span>
                <input type="text" id="inputSquadName" value="${escapeHtml(state.squadName)}" placeholder="Contoh: Skuad Garuda" />
              </div>
              <div class="preset-chips">
                <button type="button" class="preset-chip" data-preset="Skuad Alfa">Skuad Alfa</button>
                <button type="button" class="preset-chip" data-preset="Skuad Garuda">Skuad Garuda</button>
                <button type="button" class="preset-chip" data-preset="Skuad Orion">Skuad Orion</button>
                <button type="button" class="preset-chip" data-preset="Agen Mandiri">Agen Mandiri</button>
              </div>
            </div>
            <div class="form-row">
              <label>Pilih Mode Operasi:</label>
              <div class="mode-grid">
                <button type="button" class="mode-card ${state.mode === "full" ? "active" : ""}" data-mode="full">
                  <div class="mode-card-top">
                    <span class="mode-title-group">
                      <span class="icon-badge asset-badge"><img src="assets/icons/icon_mode_full.png" alt="" /></span>
                      <strong>Mode Penuh</strong>
                    </span>
                    <span class="mode-pill">LENGKAP</span>
                  </div>
                  <small>18 Soal • ±20–25 menit</small>
                </button>
                <button type="button" class="mode-card ${state.mode === "demo" ? "active" : ""}" data-mode="demo">
                  <div class="mode-card-top">
                    <span class="mode-title-group">
                      <span class="icon-badge asset-badge purple"><img src="assets/icons/icon_mode_demo.png" alt="" /></span>
                      <strong>Demo Presentasi</strong>
                    </span>
                    <span class="mode-pill">CEPAT</span>
                  </div>
                  <small>Soal inti • ±10 menit</small>
                </button>
              </div>
            </div>
            <div class="toggle-grid">
              <div class="toggle-card ${state.useTimer ? "on" : ""}" id="toggleTimerCard" role="switch" aria-checked="${state.useTimer}" tabindex="0">
                <div class="toggle-left">
                  <span class="icon-badge asset-badge emerald"><img src="assets/icons/icon_timer.png" alt="" /></span>
                  <div class="toggle-text">
                    <strong>Timer per Soal</strong>
                    <small>Batas waktu tantangan</small>
                  </div>
                </div>
                <div class="switch-ui"></div>
              </div>
              <div class="toggle-card ${state.usePowerUps ? "on" : ""}" id="togglePowerCard" role="switch" aria-checked="${state.usePowerUps}" tabindex="0">
                <div class="toggle-left">
                  <span class="icon-badge asset-badge amber"><img src="assets/icons/icon_powerup.png" alt="" /></span>
                  <div class="toggle-text">
                    <strong>3 Power-Up</strong>
                    <small>2x Poin, Hapus Opsi, +20d</small>
                  </div>
                </div>
                <div class="switch-ui"></div>
              </div>
            </div>
          </div>
          <div class="actions-row">
            <button class="btn-primary btn-launch" id="btnStartMission"><img class="btn-asset-icon" src="assets/icons/icon_rocket.png" alt="" /> Luncurkan Operasi Brankas ${getIcon("arrowRight")}</button>
          </div>
        </div>
        <div>
          <div class="vault-frame">
            <img class="hero-img" src="assets/backdrop_brankas_terkunci.png" alt="Brankas Strategi Terkunci" />
            <div class="vault-status-pill">${getIcon("lock")} 4 KUNCI DIPERLUKAN</div>
          </div>
        </div>
      </div>

      <div class="mission-strip" aria-label="Peta Empat Pos Misi">
        <div class="mission-mini-card visual">
          <img src="assets/kunci_visual.png" alt="Pos 1 Visual" />
          <div>
            <strong>1. Menara Peta</strong>
            <span>Visual • Diagram & Warna</span>
          </div>
        </div>
        <div class="mission-mini-card auditori">
          <img src="assets/kunci_auditori.png" alt="Pos 2 Auditori" />
          <div>
            <strong>2. Radio Rahasia</strong>
            <span>Auditori • Chunking</span>
          </div>
        </div>
        <div class="mission-mini-card kinestetik">
          <img src="assets/kunci_kinestetik.png" alt="Pos 3 Kinestetik" />
          <div>
            <strong>3. Bengkel Praktik</strong>
            <span>Kinestetik • Aksi & Kartu</span>
          </div>
        </div>
        <div class="mission-mini-card kombinasi">
          <img src="assets/kunci_kombinasi.png" alt="Pos 4 Kombinasi" />
          <div>
            <strong>4. Ruang Strategi</strong>
            <span>Kombinasi • Studi Kasus</span>
          </div>
        </div>
      </div>
    `;

    stage.querySelectorAll(".preset-chip").forEach((chip) => {
      chip.onclick = () => {
        document.getElementById("inputSquadName").value = chip.dataset.preset;
      };
    });

    stage.querySelectorAll(".mode-card").forEach((card) => {
      card.onclick = () => {
        state.mode = card.dataset.mode;
        stage.querySelectorAll(".mode-card").forEach((c) => c.classList.toggle("active", c.dataset.mode === state.mode));
      };
    });

    const bindSwitch = (el, getVal, setVal) => {
      const flip = () => {
        const next = !getVal();
        setVal(next);
        el.classList.toggle("on", next);
        el.setAttribute("aria-checked", String(next));
      };
      el.onclick = flip;
      el.onkeydown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          flip();
        }
      };
    };

    bindSwitch(document.getElementById("toggleTimerCard"), () => state.useTimer, (v) => { state.useTimer = v; });
    bindSwitch(document.getElementById("togglePowerCard"), () => state.usePowerUps, (v) => { state.usePowerUps = v; });

    document.getElementById("btnStartMission").onclick = () => {
      const val = document.getElementById("inputSquadName").value.trim();
      state.squadName = val || "Skuad Agen";
      playTone("ok");
      renderBriefing();
    };
  }

  // ==================== TAHAP 0: BRIEFING & POLL AWAL ====================
  function renderBriefing() {
    state.currentView = "briefing";
    stopTimer();
    updateHUD("Tahap 0: Briefing & Poll Awal", 6);

    stage.innerHTML = `
      <span class="tag">Tahap 0 • Briefing Agensi</span>
      <h2>Misi Pembuka: Apa Kebiasaan Belajarmu?</h2>
      <div class="callout info">
        <strong>Briefing Kepala Agensi:</strong> Brankas Strategi hanya terbuka bagi skuad yang membuktikan bahwa mereka dapat memakai <strong>lebih dari satu cara belajar</strong> dan memilih strategi sesuai tugas.
      </div>
      <p class="q-title">Soal 0 (Poll — tidak dinilai): Cara belajar apa yang paling sering kamu pakai saat ini?</p>
      <div class="options-grid">
        <button class="option-btn" data-habit="Visual (gambar, diagram, warna)"><span class="option-letter">A</span><span>Melihat gambar, diagram, atau memberi warna pada catatan</span></button>
        <button class="option-btn" data-habit="Auditori (mendengar & berdiskusi)"><span class="option-letter">B</span><span>Mendengarkan penjelasan atau berdiskusi lisan</span></button>
        <button class="option-btn" data-habit="Kinestetik (praktik & latihan soal)"><span class="option-letter">C</span><span>Langsung praktik, membuat kartu, atau mengerjakan latihan soal</span></button>
        <button class="option-btn" data-habit="Campuran beberapa cara"><span class="option-letter">D</span><span>Campuran tergantung materi yang dipelajari</span></button>
      </div>
    `;

    stage.querySelectorAll(".option-btn").forEach((btn) => {
      btn.onclick = () => {
        state.polls.initialHabit = btn.dataset.habit;
        playTone("ok");
        showModal({
          title: "Catatan Agen Dicatat",
          tone: "info",
          bodyHtml: `
            <p>Pilihan skuadmu: <strong>${escapeHtml(state.polls.initialHabit)}</strong>.</p>
            <div class="callout warn">
              <strong>Penting:</strong> Pilihan ini hanya menggambarkan kebiasaan awal, <strong>bukan label tipe belajar tetap</strong>. Di misi berikut, semua strategi akan kita coba dan kombinasikan!
            </div>
          `,
          okText: "Masuk Pos 1: Menara Peta →",
          onClose: () => startMission1()
        });
      };
    });
  }

  // ==================== MISI 1: MENARA PETA (VISUAL) ====================
  function startMission1() {
    state.currentView = "misi1";
    state.missionStats.misi1.correct = 0;
    state.missionStats.misi1.total = 0;
    state.missionStats.misi1.recovered = false;
    state.stepIndex = 0;
    renderMission1Step();
  }

  function renderMission1Step() {
    const steps = state.mode === "demo" ? [1, 2, 3] : [1, 2, 3, 4];
    if (state.stepIndex >= steps.length) {
      finishMission("misi1", "visual", "Kunci Visual", 0.7, () => startMission2());
      return;
    }
    const qNum = steps[state.stepIndex];
    const pct = 12 + state.stepIndex * 5;
    updateHUD(`Misi 1: Menara Peta (Soal ${qNum})`, pct);

    if (qNum === 1) renderM1_Labeling();
    else if (qNum === 2) renderM1_Hotspot();
    else if (qNum === 3) renderM1_YellowStage();
    else renderM1_VisualExample();
  }

  function renderM1_Labeling() {
    const assignments = { slot1: null, slot2: null, slot3: null };
    let selectedChip = null;

    stage.innerHTML = `
      ${missionBannerHtml("misi1")}
      <div class="q-header">
        <span class="tag visual">Misi 1 • Menara Peta (Visual) • Soal 1</span>
        <span class="muted">Tipe: Labeling (Seret atau Klik)</span>
      </div>
      <p class="q-title">Seret (atau klik lalu klik kotak tujuan) 3 label tahap memori ke posisi yang tepat pada diagram alur memori!</p>

      <div class="diagram-board">
        <div class="diagram-flow">
          <div class="diag-node sensorik">
            <div class="diag-node-icon">${getIcon("eye")}</div>
            <div class="drop-slot" data-slot="slot1">[ Klik / Letakkan Label 1 ]</div>
            <p class="muted">Menangkap informasi sesaat (0,5–3 detik) dari pancaindra</p>
          </div>
          <div class="diag-arrow">
            <span class="hotspot-target" style="cursor:default;">Perhatian ➔</span>
          </div>
          <div class="diag-node kerja">
            <div class="diag-node-icon">${getIcon("bolt")}</div>
            <div class="drop-slot" data-slot="slot2">[ Klik / Letakkan Label 2 ]</div>
            <p class="muted">Kapasitas <strong>PALING TERBATAS</strong> (~4–7 unit); terbantu chunking</p>
          </div>
          <div class="diag-arrow">
            <span class="muted"><strong>Pengkodean ➔</strong></span>
          </div>
          <div class="diag-node panjang">
            <div class="diag-node-icon">${getIcon("shield")}</div>
            <div class="drop-slot" data-slot="slot3">[ Klik / Letakkan Label 3 ]</div>
            <p class="muted">Kapasitas sangat besar; tersimpan lama bila dilatih berjarak</p>
          </div>
        </div>

        <div class="label-bank" id="labelBank">
          <div class="draggable-chip" draggable="true" data-value="Memori Kerja">Memori Kerja</div>
          <div class="draggable-chip" draggable="true" data-value="Memori Jangka Panjang">Memori Jangka Panjang</div>
          <div class="draggable-chip" draggable="true" data-value="Memori Sensorik">Memori Sensorik</div>
        </div>
      </div>

      <div class="actions-row">
        <button class="btn-secondary" id="btnResetLabels">${getIcon("refresh")} Ulangi Penempatan</button>
        <button class="btn-primary" id="btnCheckLabels">${getIcon("check")} Periksa Jawaban</button>
      </div>
    `;

    function refreshUI() {
      const usedValues = Object.values(assignments).filter(Boolean);
      stage.querySelectorAll(".draggable-chip").forEach((chip) => {
        chip.classList.toggle("used", usedValues.includes(chip.dataset.value));
        chip.classList.toggle("selected", selectedChip === chip.dataset.value);
      });
      stage.querySelectorAll(".drop-slot").forEach((slot) => {
        const val = assignments[slot.dataset.slot];
        slot.textContent = val || `[ Klik / Letakkan Label ${slot.dataset.slot.replace("slot", "")} ]`;
        slot.classList.toggle("filled", Boolean(val));
      });
    }

    stage.querySelectorAll(".draggable-chip").forEach((chip) => {
      chip.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", chip.dataset.value);
        selectedChip = chip.dataset.value;
      });
      chip.addEventListener("click", () => {
        selectedChip = selectedChip === chip.dataset.value ? null : chip.dataset.value;
        refreshUI();
      });
    });

    stage.querySelectorAll(".drop-slot").forEach((slot) => {
      slot.addEventListener("dragover", (e) => {
        e.preventDefault();
        slot.classList.add("drag-over");
      });
      slot.addEventListener("dragleave", () => slot.classList.remove("drag-over"));
      slot.addEventListener("drop", (e) => {
        e.preventDefault();
        slot.classList.remove("drag-over");
        const val = e.dataTransfer.getData("text/plain") || selectedChip;
        if (val) {
          Object.keys(assignments).forEach((k) => { if (assignments[k] === val) assignments[k] = null; });
          assignments[slot.dataset.slot] = val;
          selectedChip = null;
          refreshUI();
        }
      });
      slot.addEventListener("click", () => {
        if (selectedChip) {
          Object.keys(assignments).forEach((k) => { if (assignments[k] === selectedChip) assignments[k] = null; });
          assignments[slot.dataset.slot] = selectedChip;
          selectedChip = null;
          refreshUI();
        } else if (assignments[slot.dataset.slot]) {
          assignments[slot.dataset.slot] = null;
          refreshUI();
        }
      });
    });

    document.getElementById("btnResetLabels").onclick = () => {
      assignments.slot1 = assignments.slot2 = assignments.slot3 = null;
      selectedChip = null;
      refreshUI();
    };

    const submit = (timedOut = false) => {
      const ok = !timedOut &&
        assignments.slot1 === "Memori Sensorik" &&
        assignments.slot2 === "Memori Kerja" &&
        assignments.slot3 === "Memori Jangka Panjang";
      recordResult("misi1", ok);
      if (ok) {
        const pts = awardPoints(100);
        playTone("ok");
        showModal({
          title: `Benar! (+${pts} poin)`,
          tone: "ok",
          bodyHtml: "<p>Tepat! Diagram itu membantumu melihat alur memori: <strong>Memori Sensorik → Memori Kerja → Memori Jangka Panjang</strong>.</p>",
          onClose: () => { state.stepIndex++; renderMission1Step(); }
        });
      } else {
        playTone("bad");
        showModal({
          title: timedOut ? "Waktu Habis" : "Belum Tepat",
          tone: "warn",
          bodyHtml: "<p>Urutan tahap memori yang tepat adalah: <strong>1. Memori Sensorik</strong> (biru) → <strong>2. Memori Kerja</strong> (kuning) → <strong>3. Memori Jangka Panjang</strong> (hijau).</p>",
          onClose: () => { state.stepIndex++; renderMission1Step(); }
        });
      }
    };

    document.getElementById("btnCheckLabels").onclick = () => submit(false);
    startTimer(60, () => submit(true));
  }

  function renderM1_Hotspot() {
    stage.innerHTML = `
      ${missionBannerHtml("misi1")}
      <div class="q-header">
        <span class="tag visual">Misi 1 • Menara Peta (Visual) • Soal 2</span>
        <span class="muted">Tipe: Hotspot (Ketuk Area Diagram)</span>
      </div>
      <p class="q-title">Ketuk bagian diagram tempat <strong>perhatian</strong> memilih informasi yang diteruskan ke tahap berikutnya!</p>

      <div class="diagram-board">
        <div class="diagram-flow">
          <div class="diag-node sensorik wrong-spot" style="cursor:pointer;">
            <div class="diag-node-icon">${getIcon("eye")}</div>
            <strong>Memori Sensorik</strong>
            <span class="muted">Menangkap rangsangan sesaat</span>
          </div>
          <div class="diag-arrow">
            <button class="hotspot-target" id="hotspotPerhatian">
              Perhatian<br/>(Seleksi Informasi)
            </button>
            <button class="hotspot-arrow-btn" id="hotspotArrow" aria-label="Panah Perhatian">➔</button>
          </div>
          <div class="diag-node kerja wrong-spot" style="cursor:pointer;">
            <div class="diag-node-icon">${getIcon("bolt")}</div>
            <strong>Memori Kerja</strong>
            <span class="muted">Mengolah informasi aktif</span>
          </div>
          <div class="diag-arrow wrong-spot" style="cursor:pointer;">
            <span class="muted"><strong>Latihan &<br/>Pengkodean ➔</strong></span>
          </div>
          <div class="diag-node panjang wrong-spot" style="cursor:pointer;">
            <div class="diag-node-icon">${getIcon("shield")}</div>
            <strong>Memori Jangka Panjang</strong>
            <span class="muted">Penyimpanan jangka panjang</span>
          </div>
        </div>
      </div>
      <p class="muted">Klik langsung bagian yang menunjukkan proses <strong>perhatian</strong> pada diagram di atas.</p>
    `;

    const hitCorrect = () => {
      recordResult("misi1", true);
      const pts = awardPoints(100);
      playTone("ok");
      showModal({
        title: `Tepat! (+${pts} poin)`,
        tone: "ok",
        bodyHtml: "<p>Benar! <strong>Perhatian</strong> berada di antara Memori Sensorik dan Memori Kerja—bertugas menyaring informasi relevan agar tidak membebani memori kerja.</p>",
        onClose: () => { state.stepIndex++; renderMission1Step(); }
      });
    };

    const hitWrong = (timedOut = false) => {
      recordResult("misi1", false);
      playTone("bad");
      showModal({
        title: timedOut ? "Waktu Habis" : "Belum Tepat",
        tone: "warn",
        bodyHtml: "<p>Area yang tepat adalah <strong>panah Perhatian (berwarna oranye)</strong> di antara <em>Memori Sensorik</em> dan <em>Memori Kerja</em>.</p>",
        onClose: () => { state.stepIndex++; renderMission1Step(); }
      });
    };

    document.getElementById("hotspotPerhatian").onclick = hitCorrect;
    document.getElementById("hotspotArrow").onclick = hitCorrect;
    stage.querySelectorAll(".wrong-spot").forEach((el) => { el.onclick = () => hitWrong(false); });
    startTimer(45, () => hitWrong(true));
  }

  function renderM1_YellowStage() {
    renderMCQ({
      missionKey: "misi1",
      tag: "Misi 1 • Menara Peta (Visual) • Soal 3",
      tagClass: "visual",
      diagramPreview: true,
      prompt: "Pada diagram berkode warna, tahap berwarna kuning berkapasitas paling terbatas. Tahap apa itu?",
      options: ["Memori sensorik", "Memori kerja", "Memori jangka panjang", "Perhatian selektif"],
      correctIndex: 1,
      timerSec: 45,
      okMsg: "Tepat! Memori kerja (kuning) memiliki kapasitas terbatas sehingga sangat terbantu strategi visual dan chunking.",
      badMsg: "Tahap berwarna kuning adalah Memori Kerja, yang kapasitasnya paling terbatas.",
      onNext: () => { state.stepIndex++; renderMission1Step(); }
    });
  }

  function renderM1_VisualExample() {
    renderMCQ({
      missionKey: "misi1",
      tag: "Misi 1 • Menara Peta (Visual) • Soal 4",
      tagClass: "visual",
      prompt: "Mana contoh strategi belajar berbantuan visual?",
      options: [
        "Membuat peta konsep dan memberi kode warna.",
        "Mendengarkan rekaman sambil berjalan.",
        "Menyusun kartu istilah secara fisik.",
        "Menghafal tanpa catatan sambil menutup mata."
      ],
      correctIndex: 0,
      timerSec: 45,
      okMsg: "Benar! Peta konsep dan kode warna membantu memvisualisasikan hubungan antarkonsep.",
      badMsg: "Contoh strategi visual adalah membuat peta konsep dan memberi kode warna (A).",
      onNext: () => { state.stepIndex++; renderMission1Step(); }
    });
  }

  // ==================== MISI 2: RADIO RAHASIA (AUDITORI) ====================
  function startMission2() {
    state.currentView = "misi2";
    state.missionStats.misi2.correct = 0;
    state.missionStats.misi2.total = 0;
    state.missionStats.misi2.recovered = false;
    state.stepIndex = 0;
    renderMission2Step();
  }

  function renderRadioBanner(container) {
    const box = document.createElement("div");
    box.className = "radio-box";
    box.innerHTML = `
      <div class="inline-title"><strong>${getIcon("radio")} Transmisi Radio Rahasia (Pos 2 — ±40 detik)</strong></div>
      <div class="muted" style="color:#c7d2fe;">Putar transmisi suara terlebih dahulu sebelum menjawab soal auditori. Kamu juga dapat mengunggah rekaman MP3 kelompok sendiri.</div>
      <div class="radio-controls">
        <button class="btn-primary" id="btnPlayTTS">${getIcon("play")} Putar Transmisi Suara</button>
        <button class="btn-secondary" id="btnStopTTS">${getIcon("stop")} Hentikan</button>
        <button class="btn-secondary" id="btnToggleTranscript">${getIcon("doc")} Transkrip Aksesibilitas</button>
        <label class="btn-secondary" style="cursor:pointer;">
          ${getIcon("upload")} Unggah MP3/WAV
          <input type="file" id="inputCustomAudio" accept="audio/*" style="display:none;" />
        </label>
      </div>
      <div id="customAudioWrap" class="${state.uploadedAudioUrl ? "" : "hidden"}" style="margin-top:10px;">
        <audio id="customAudioEl" controls src="${state.uploadedAudioUrl || ""}" style="width:100%;"></audio>
      </div>
      <div id="transcriptBox" class="transcript-box hidden">${escapeHtml(AUDIO_SCRIPT)}</div>
    `;
    container.appendChild(box);

    box.querySelector("#btnPlayTTS").onclick = () => {
      if (state.uploadedAudioUrl) {
        const el = box.querySelector("#customAudioEl");
        el.currentTime = 0;
        el.play();
        return;
      }
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(AUDIO_SCRIPT);
        utter.lang = "id-ID";
        utter.rate = 0.96;
        window.speechSynthesis.speak(utter);
      } else {
        box.querySelector("#transcriptBox").classList.remove("hidden");
      }
    };

    box.querySelector("#btnStopTTS").onclick = () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      const el = box.querySelector("#customAudioEl");
      if (el) el.pause();
    };

    box.querySelector("#btnToggleTranscript").onclick = () => {
      box.querySelector("#transcriptBox").classList.toggle("hidden");
    };

    box.querySelector("#inputCustomAudio").onchange = (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      state.uploadedAudioUrl = URL.createObjectURL(file);
      const wrap = box.querySelector("#customAudioWrap");
      const el = box.querySelector("#customAudioEl");
      el.src = state.uploadedAudioUrl;
      wrap.classList.remove("hidden");
      el.play();
    };
  }

  function renderMission2Step() {
    const steps = state.mode === "demo" ? [5, 6, 8] : [5, 6, 7, 8];
    if (state.stepIndex >= steps.length) {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      finishMission("misi2", "auditori", "Kunci Auditori", 0.65, () => startMission3());
      return;
    }
    const qNum = steps[state.stepIndex];
    updateHUD(`Misi 2: Radio Rahasia (Soal ${qNum})`, 34 + state.stepIndex * 5);

    if (qNum === 5) {
      renderMCQ({
        missionKey: "misi2",
        tag: "Misi 2 • Radio Rahasia (Auditori) • Soal 5",
        tagClass: "auditori",
        includeRadio: true,
        prompt: "Menurut audio transmisi, apa manfaat chunking?",
        options: [
          "Mengelompokkan informasi menjadi unit bermakna agar lebih mudah diingat",
          "Menambah kapasitas memori kerja menjadi tak terbatas",
          "Menghilangkan kebutuhan untuk mengulang materi",
          "Menggantikan memori sensorik"
        ],
        correctIndex: 0,
        timerSec: 45,
        okMsg: "Tepat! Chunking membantu memori kerja yang terbatas dengan menyusun informasi menjadi unit bermakna.",
        badMsg: "Manfaat chunking adalah mengelompokkan informasi menjadi unit bermakna agar lebih mudah diingat.",
        onNext: () => { state.stepIndex++; renderMission2Step(); }
      });
    } else if (qNum === 6) {
      renderM2_FillBlank();
    } else if (qNum === 7) {
      renderMCQ({
        missionKey: "misi2",
        tag: "Misi 2 • Radio Rahasia (Auditori) • Soal 7",
        tagClass: "auditori",
        includeRadio: true,
        prompt: "Strategi apa yang disebut di audio untuk memeriksa pemahaman?",
        options: [
          "Membaca cepat tanpa jeda",
          "Menjelaskan ulang dengan kata-kata sendiri",
          "Menyalin teks persis seperti buku",
          "Mendengarkan musik keras saat belajar"
        ],
        correctIndex: 1,
        timerSec: 45,
        okMsg: "Benar! Menjelaskan ulang dengan kata-kata sendiri (self-explanation) langsung menguji apakah kita paham.",
        badMsg: "Strategi yang disebut di audio adalah menjelaskan ulang dengan kata-kata sendiri.",
        onNext: () => { state.stepIndex++; renderMission2Step(); }
      });
    } else {
      renderM2_AudioResponse();
    }
  }

  function renderM2_FillBlank() {
    stage.innerHTML = `
      ${missionBannerHtml("misi2")}
      <div class="q-header">
        <span class="tag auditori">Misi 2 • Radio Rahasia (Auditori) • Soal 6</span>
        <span class="muted">Tipe: Fill-in-the-blank</span>
      </div>
      <div id="radioSlot"></div>
      <p class="q-title">Lengkapi kalimat berikut sesuai isi transmisi:</p>
      <div class="dropdown-sentence">
        "Nomor telepon lebih mudah diingat jika dibaca per
        <input type="text" id="fillBlankInput" placeholder="ketik 1 kata..." style="width:180px;display:inline-block;" />,
        bukan angka per angka."
      </div>
      <div class="actions-row">
        <button class="btn-primary" id="btnSubmitFill">Periksa Jawaban</button>
      </div>
    `;
    renderRadioBanner(document.getElementById("radioSlot"));

    const submit = (timedOut = false) => {
      const ans = document.getElementById("fillBlankInput").value.trim().toLowerCase();
      const ok = !timedOut && (ans === "kelompok" || ans === "grup" || ans === "unit");
      recordResult("misi2", ok);
      if (ok) {
        const pts = awardPoints(100);
        playTone("ok");
        showModal({
          title: `Benar! (+${pts} poin)`,
          tone: "ok",
          bodyHtml: "<p>Tepat! Membaca per <strong>kelompok</strong> angka adalah contoh nyata strategi <em>chunking</em>.</p>",
          onClose: () => { state.stepIndex++; renderMission2Step(); }
        });
      } else {
        playTone("bad");
        showModal({
          title: timedOut ? "Waktu Habis" : "Belum Tepat",
          tone: "warn",
          bodyHtml: "<p>Kata yang tepat sesuai audio adalah <strong>kelompok</strong> (<em>per kelompok angka</em>).</p>",
          onClose: () => { state.stepIndex++; renderMission2Step(); }
        });
      }
    };

    document.getElementById("btnSubmitFill").onclick = () => submit(false);
    document.getElementById("fillBlankInput").addEventListener("keydown", (e) => {
      if (e.key === "Enter") submit(false);
    });
    startTimer(45, () => submit(true));
  }

  function renderM2_AudioResponse() {
    // Sesuai Bagian 8: Soal 8 tidak dihitung dalam akurasi otomatis misi, dicek rubrik sederhana!
    stage.innerHTML = `
      ${missionBannerHtml("misi2")}
      <div class="q-header">
        <span class="tag auditori">Misi 2 • Radio Rahasia (Auditori) • Soal 8</span>
        <span class="muted">Audio / Penjelasan Lisan (Rubrik Mandiri • Tidak memengaruhi akurasi otomatis)</span>
      </div>
      <p class="q-title">Jelaskan <em>chunking</em> dengan kata-katamu sendiri (maksimal 20 detik) secara lisan ke teman skuadmu, lalu catat ringkasannya!</p>
      <div class="callout info">
        <strong>Rubrik Sederhana:</strong> Pastikan penjelasanmu menyebut: (1) <em>unit bermakna</em> dan (2) <em>minimal satu contoh</em>.
      </div>
      <div class="actions-row" style="margin-top:8px;">
        <button class="btn-secondary" id="btnTimer20">${getIcon("timer")} Mulai Timer Bicara 20 Detik</button>
        <span id="speakCountdown" style="font-weight:700;font-size:18px;color:#c084fc;">20 detik</span>
      </div>
      <div class="form-row" style="margin-top:14px;">
        <label for="txtSelfExplain">Ringkasan penjelasan & contoh skuadmu:</label>
        <textarea id="txtSelfExplain" rows="3" placeholder="Contoh: Chunking adalah mengelompokkan informasi jadi unit bermakna, misalnya menghafal kode pos atau nomor HP per 4 angka..."></textarea>
      </div>
      <div class="checkbox-row" style="margin-top:10px;">
        <label><input type="checkbox" id="chkRubrik1" /> Sudah menyebut pengelompokan / unit bermakna</label>
        <label><input type="checkbox" id="chkRubrik2" /> Sudah memberi minimal 1 contoh nyata</label>
      </div>
      <div class="actions-row">
        <button class="btn-primary" id="btnFinishQ8">Selesai & Evaluasi Misi 2 →</button>
      </div>
    `;

    stopTimer();
    let speakId = null;
    document.getElementById("btnTimer20").onclick = () => {
      if (speakId) clearInterval(speakId);
      let t = 20;
      const el = document.getElementById("speakCountdown");
      el.textContent = `${t} detik`;
      speakId = setInterval(() => {
        t -= 1;
        el.textContent = t > 0 ? `${t} detik` : "Waktu bicara selesai!";
        if (t <= 0) clearInterval(speakId);
      }, 1000);
    };

    document.getElementById("btnFinishQ8").onclick = () => {
      if (speakId) clearInterval(speakId);
      const txt = document.getElementById("txtSelfExplain").value.trim();
      const r1 = document.getElementById("chkRubrik1").checked;
      const r2 = document.getElementById("chkRubrik2").checked;
      state.polls.audioSelfCheck = txt || "(Dijelaskan secara lisan di skuad)";
      const pts = awardPoints(r1 && r2 ? 100 : 50);
      playTone("ok");
      showModal({
        title: `Bagus! (+${pts} poin partisipasi)`,
        tone: "ok",
        bodyHtml: "<p>Menjelaskan ulang dengan kata-kata sendiri adalah strategi auditori-verbal yang kuat untuk memeriksa pemahaman.</p>",
        onClose: () => { state.stepIndex++; renderMission2Step(); }
      });
    };
  }

  // ==================== MISI 3: BENGKEL PRAKTIK (KINESTETIK) ====================
  function startMission3() {
    state.currentView = "misi3";
    state.missionStats.misi3.correct = 0;
    state.missionStats.misi3.total = 0;
    state.missionStats.misi3.recovered = false;
    state.stepIndex = 0;
    renderMission3Step();
  }

  function renderMission3Step() {
    const steps = state.mode === "demo" ? [9, 11, 12] : [9, 10, 11, 12];
    if (state.stepIndex >= steps.length) {
      finishMission("misi3", "kinestetik", "Kunci Kinestetik", 0.65, () => startMission4());
      return;
    }
    const qNum = steps[state.stepIndex];
    updateHUD(`Misi 3: Bengkel Praktik (Soal ${qNum})`, 54 + state.stepIndex * 5);

    if (qNum === 9) renderM3_Reorder();
    else if (qNum === 10) renderM3_Match();
    else if (qNum === 11) renderM3_Categorize();
    else renderM3_PhysicalCode();
  }

  function renderM3_Reorder() {
    const correctOrder = [
      "Pelajari materi dengan penuh perhatian",
      "Tutup catatan lalu tulis atau ucapkan yang diingat",
      "Periksa catatan dan koreksi bagian yang terlewat",
      "Ulangi latihan beberapa hari kemudian (berjarak)"
    ];
    let items = [correctOrder[2], correctOrder[0], correctOrder[3], correctOrder[1]];

    stage.innerHTML = `
      ${missionBannerHtml("misi3")}
      <div class="q-header">
        <span class="tag kinestetik">Misi 3 • Bengkel Praktik (Kinestetik) • Soal 9</span>
        <span class="muted">Tipe: Reorder (Urutkan Langkah)</span>
      </div>
      <p class="q-title">Susun 4 langkah <strong>latihan mengingat (retrieval practice)</strong> dari awal hingga akhir menggunakan tombol ▲ / ▼:</p>
      <div class="reorder-list" id="reorderList"></div>
      <div class="actions-row">
        <button class="btn-primary" id="btnCheckReorder">Periksa Urutan</button>
      </div>
    `;

    function drawList() {
      const list = document.getElementById("reorderList");
      list.innerHTML = "";
      items.forEach((text, idx) => {
        const row = document.createElement("div");
        row.className = "reorder-item";
        row.innerHTML = `
          <span><strong>${idx + 1}.</strong> ${escapeHtml(text)}</span>
          <div class="reorder-controls">
            <button class="mini-btn" data-dir="up" ${idx === 0 ? "disabled" : ""}>▲</button>
            <button class="mini-btn" data-dir="down" ${idx === items.length - 1 ? "disabled" : ""}>▼</button>
          </div>
        `;
        row.querySelector('[data-dir="up"]').onclick = () => {
          [items[idx - 1], items[idx]] = [items[idx], items[idx - 1]];
          drawList();
        };
        row.querySelector('[data-dir="down"]').onclick = () => {
          [items[idx + 1], items[idx]] = [items[idx], items[idx + 1]];
          drawList();
        };
        list.appendChild(row);
      });
    }
    drawList();

    const submit = (timedOut = false) => {
      const ok = !timedOut && items.every((t, i) => t === correctOrder[i]);
      recordResult("misi3", ok);
      if (ok) {
        const pts = awardPoints(120);
        playTone("ok");
        showModal({
          title: `Urutan Tepat! (+${pts} poin)`,
          tone: "ok",
          bodyHtml: "<p>Benar! Latihan mengingat tanpa melihat catatan lalu memeriksa koreksi dan mengulang berjarak memperkuat memori jangka panjang.</p>",
          onClose: () => { state.stepIndex++; renderMission3Step(); }
        });
      } else {
        playTone("bad");
        showModal({
          title: timedOut ? "Waktu Habis" : "Urutan Belum Tepat",
          tone: "warn",
          bodyHtml: `<ol>${correctOrder.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}</ol>`,
          onClose: () => { state.stepIndex++; renderMission3Step(); }
        });
      }
    };

    document.getElementById("btnCheckReorder").onclick = () => submit(false);
    startTimer(75, () => submit(true));
  }

  function renderM3_Match() {
    const pairs = [
      { id: "flash", left: "Flashcard", right: "Menebak jawaban sebelum membalik kartu" },
      { id: "map", left: "Peta konsep", right: "Menggambar hubungan antarkonsep" },
      { id: "voice", left: "Rekam suara", right: "Menjelaskan materi lalu memutar ulang" },
      { id: "quiz", left: "Soal latihan", right: "Mengerjakan soal tanpa melihat catatan" }
    ];
    const rightShuffled = [pairs[2], pairs[0], pairs[3], pairs[1]];
    let selectedLeft = null;
    const matched = {}; // leftId -> rightId

    stage.innerHTML = `
      ${missionBannerHtml("misi3")}
      <div class="q-header">
        <span class="tag kinestetik">Misi 3 • Bengkel Praktik (Kinestetik) • Soal 10</span>
        <span class="muted">Tipe: Match (Pasangkan Strategi)</span>
      </div>
      <p class="q-title">Klik satu <strong>Strategi</strong> di kiri, lalu klik <strong>Contoh Aktivitasnya</strong> di kanan hingga semua berpasangan:</p>
      <div class="match-grid">
        <div class="match-col" id="matchLeft"></div>
        <div class="match-col" id="matchRight"></div>
      </div>
      <div class="actions-row">
        <button class="btn-secondary" id="btnResetMatch">${getIcon("refresh")} Reset Pasangan</button>
        <button class="btn-primary" id="btnCheckMatch">${getIcon("check")} Periksa Pasangan</button>
      </div>
    `;

    function drawMatch() {
      const leftCol = document.getElementById("matchLeft");
      const rightCol = document.getElementById("matchRight");
      leftCol.innerHTML = "";
      rightCol.innerHTML = "";

      pairs.forEach((p) => {
        const b = document.createElement("button");
        b.className = "match-card";
        if (selectedLeft === p.id) b.classList.add("selected");
        if (matched[p.id]) b.classList.add("paired");
        const pairedRight = matched[p.id] ? pairs.find((x) => x.id === matched[p.id]).right : "";
        b.innerHTML = `<strong>${escapeHtml(p.left)}</strong>${pairedRight ? `<br/><small class="muted">→ ${escapeHtml(pairedRight)}</small>` : ""}`;
        b.onclick = () => {
          selectedLeft = p.id;
          drawMatch();
        };
        leftCol.appendChild(b);
      });

      const pairedRights = Object.values(matched);
      rightShuffled.forEach((p) => {
        const b = document.createElement("button");
        b.className = "match-card";
        if (pairedRights.includes(p.id)) b.classList.add("paired");
        b.textContent = p.right;
        b.onclick = () => {
          if (!selectedLeft) return;
          Object.keys(matched).forEach((k) => { if (matched[k] === p.id) delete matched[k]; });
          matched[selectedLeft] = p.id;
          selectedLeft = null;
          drawMatch();
        };
        rightCol.appendChild(b);
      });
    }
    drawMatch();

    document.getElementById("btnResetMatch").onclick = () => {
      Object.keys(matched).forEach((k) => delete matched[k]);
      selectedLeft = null;
      drawMatch();
    };

    const submit = (timedOut = false) => {
      const ok = !timedOut && pairs.every((p) => matched[p.id] === p.id);
      recordResult("misi3", ok);
      if (ok) {
        const pts = awardPoints(120);
        playTone("ok");
        showModal({
          title: `Semua Cocok! (+${pts} poin)`,
          tone: "ok",
          bodyHtml: "<p>Mantap! Kamu berhasil membedakan cara penggunaan aktif dari flashcard, peta konsep, rekam suara, dan soal latihan.</p>",
          onClose: () => { state.stepIndex++; renderMission3Step(); }
        });
      } else {
        playTone("bad");
        showModal({
          title: timedOut ? "Waktu Habis" : "Pasangan Belum Tepat",
          tone: "warn",
          bodyHtml: `<ul>${pairs.map((p) => `<li><strong>${escapeHtml(p.left)}</strong> → ${escapeHtml(p.right)}</li>`).join("")}</ul>`,
          onClose: () => { state.stepIndex++; renderMission3Step(); }
        });
      }
    };

    document.getElementById("btnCheckMatch").onclick = () => submit(false);
    startTimer(75, () => submit(true));
  }

  function renderM3_Categorize() {
    const items = [
      { id: "c1", text: "Poster ringkas", cat: "visual" },
      { id: "c2", text: "Diskusi dengan teman", cat: "auditori" },
      { id: "c3", text: "Mengerjakan soal latihan", cat: "kinestetik" },
      { id: "c4", text: "Kode warna pada catatan", cat: "visual" },
      { id: "c5", text: "Merekam penjelasan sendiri", cat: "auditori" },
      { id: "c6", text: "Menyusun kartu istilah secara fisik", cat: "kinestetik" }
    ];
    const placed = {};
    let selectedId = null;

    stage.innerHTML = `
      ${missionBannerHtml("misi3")}
      <div class="q-header">
        <span class="tag kinestetik">Misi 3 • Bengkel Praktik (Kinestetik) • Soal 11</span>
        <span class="muted">Tipe: Categorize (Klik kartu lalu klik kolom jalur)</span>
      </div>
      <p class="q-title">Kelompokkan 6 aktivitas belajar ke jalur <strong>Visual</strong>, <strong>Auditori</strong>, atau <strong>Kinestetik</strong>:</p>
      <div class="label-bank" id="catBank"></div>
      <div class="cat-columns">
        <div class="cat-box visual" data-cat="visual"><h4>${getIcon("eye")} Visual</h4></div>
        <div class="cat-box auditori" data-cat="auditori"><h4>${getIcon("headphones")} Auditori</h4></div>
        <div class="cat-box kinestetik" data-cat="kinestetik"><h4>${getIcon("hand")} Kinestetik / Praktik</h4></div>
      </div>
      <div class="actions-row">
        <button class="btn-secondary" id="btnResetCat">${getIcon("refresh")} Ulangi</button>
        <button class="btn-primary" id="btnCheckCat">${getIcon("check")} Periksa Pengelompokan</button>
      </div>
    `;

    function drawCat() {
      const bank = document.getElementById("catBank");
      bank.innerHTML = "";
      items.forEach((it) => {
        if (!placed[it.id]) {
          const chip = document.createElement("div");
          chip.className = `draggable-chip ${selectedId === it.id ? "selected" : ""}`;
          chip.textContent = it.text;
          chip.onclick = () => { selectedId = selectedId === it.id ? null : it.id; drawCat(); };
          bank.appendChild(chip);
        }
      });

      stage.querySelectorAll(".cat-box").forEach((box) => {
        const cat = box.dataset.cat;
        const header = box.querySelector("h4").outerHTML;
        box.innerHTML = header;
        items.filter((it) => placed[it.id] === cat).forEach((it) => {
          const pill = document.createElement("button");
          pill.className = "match-card";
          pill.textContent = `${it.text} ✕`;
          pill.onclick = (e) => {
            e.stopPropagation();
            delete placed[it.id];
            drawCat();
          };
          box.appendChild(pill);
        });
        box.onclick = () => {
          if (selectedId) {
            placed[selectedId] = cat;
            selectedId = null;
            drawCat();
          }
        };
      });
    }
    drawCat();

    document.getElementById("btnResetCat").onclick = () => {
      Object.keys(placed).forEach((k) => delete placed[k]);
      selectedId = null;
      drawCat();
    };

    const submit = (timedOut = false) => {
      const ok = !timedOut && items.every((it) => placed[it.id] === it.cat);
      recordResult("misi3", ok);
      if (ok) {
        const pts = awardPoints(120);
        playTone("ok");
        showModal({
          title: `Pengelompokan Tepat! (+${pts} poin)`,
          tone: "ok",
          bodyHtml: "<p>Benar! Kamu bisa memetakan aktivitas mana yang mengandalkan jalur visual, auditori, dan praktik aktif.</p>",
          onClose: () => { state.stepIndex++; renderMission3Step(); }
        });
      } else {
        playTone("bad");
        showModal({
          title: timedOut ? "Waktu Habis" : "Masih Ada yang Tertukar",
          tone: "warn",
          bodyHtml: `
            <p><strong>Visual:</strong> Poster ringkas, Kode warna.<br/>
            <strong>Auditori:</strong> Diskusi dengan teman, Merekam penjelasan sendiri.<br/>
            <strong>Kinestetik:</strong> Mengerjakan soal latihan, Menyusun kartu istilah.</p>
          `,
          onClose: () => { state.stepIndex++; renderMission3Step(); }
        });
      }
    };

    document.getElementById("btnCheckCat").onclick = () => submit(false);
    startTimer(90, () => submit(true));
  }

  function renderM3_PhysicalCode() {
    stage.innerHTML = `
      ${missionBannerHtml("misi3")}
      <div class="q-header">
        <span class="tag kinestetik">Misi 3 • Bengkel Praktik (Kinestetik) • Soal 12</span>
        <span class="muted">Tipe: Aksi Fisik di Kelas + Kata Kode</span>
      </div>
      <p class="q-title">Susun 4 kartu tahap memori di meja dalam 30 detik, lalu masukkan kata kode dari fasilitator!</p>
      <div class="callout info">
        <strong>Panduan Aksi Fisik:</strong> Jika bermain berkelompok di kelas, susun kartu fisik dari fasilitator (<em>Memori Sensorik → Perhatian → Memori Kerja → Memori Jangka Panjang</em>). Jika bermain mandiri/online, jalankan simulasi timer 30 detik lalu klik petunjuk kode.
      </div>
      <div class="actions-row" style="margin-top:8px;">
        <button class="btn-secondary" id="btnPhysical30">${getIcon("timer")} Mulai Timer Aksi Fisik 30 Detik</button>
        <span id="physCountdown" style="font-weight:700;font-size:18px;color:#4ade80;">30 detik</span>
        <button class="btn-secondary" id="btnSoloHint">${getIcon("key")} Mode Mandiri: Lihat Kata Kode</button>
      </div>
      <div class="form-row" style="margin-top:16px;">
        <label for="inputCodeWord">Masukkan Kata Kode dari Fasilitator:</label>
        <input type="text" id="inputCodeWord" placeholder="Ketik kata kode (default: CHUNK30)" />
      </div>
      <div class="actions-row">
        <button class="btn-primary" id="btnSubmitCode">${getIcon("unlock")} Buka Kunci dengan Kata Kode</button>
      </div>
    `;

    stopTimer();
    let physId = null;
    document.getElementById("btnPhysical30").onclick = () => {
      if (physId) clearInterval(physId);
      let t = 30;
      const el = document.getElementById("physCountdown");
      el.textContent = `${t} detik`;
      physId = setInterval(() => {
        t -= 1;
        el.textContent = t > 0 ? `${t} detik` : "Selesai! Cek susunan kartu ke fasilitator.";
        if (t <= 0) clearInterval(physId);
      }, 1000);
    };

    document.getElementById("btnSoloHint").onclick = () => {
      document.getElementById("inputCodeWord").value = state.codeWord;
    };

    document.getElementById("btnSubmitCode").onclick = () => {
      if (physId) clearInterval(physId);
      const val = document.getElementById("inputCodeWord").value.trim().toUpperCase();
      const ok = val === state.codeWord.trim().toUpperCase();
      recordResult("misi3", ok);
      if (ok) {
        const pts = awardPoints(150);
        playTone("ok");
        showModal({
          title: `Kode Diterima! (+${pts} poin)`,
          tone: "ok",
          bodyHtml: "<p>Mantap! Aksi fisik menyusun urutan tahap memori membantumu mengingat alur pemrosesan informasi.</p>",
          onClose: () => { state.stepIndex++; renderMission3Step(); }
        });
      } else {
        playTone("bad");
        showModal({
          title: "Kata Kode Salah",
          tone: "warn",
          bodyHtml: `<p>Periksa kembali susunan kartu dan minta kata kode dari fasilitator (kata kode sesi ini: <strong>${escapeHtml(state.codeWord)}</strong>).</p>`,
          onClose: () => { state.stepIndex++; renderMission3Step(); }
        });
      }
    };
  }

  // ==================== MISI 4: RUANG STRATEGI (KOMBINASI) ====================
  function startMission4() {
    state.currentView = "misi4";
    state.missionStats.misi4.correct = 0;
    state.missionStats.misi4.total = 0;
    state.missionStats.misi4.recovered = false;
    state.stepIndex = 0;
    renderMission4Step();
  }

  function renderMission4Step() {
    const steps = [13, 14, 15];
    if (state.stepIndex >= steps.length) {
      finishMission("misi4", "kombinasi", "Kunci Kombinasi", 0.65, () => renderDebrief());
      return;
    }
    const qNum = steps[state.stepIndex];
    updateHUD(`Misi 4: Ruang Strategi (Soal ${qNum})`, 76 + state.stepIndex * 6);

    if (qNum === 13) {
      renderMCQ({
        missionKey: "misi4",
        tag: "Misi 4 • Ruang Strategi (Kombinasi) • Soal 13",
        tagClass: "kombinasi",
        discussionBanner: true,
        prompt: "Studi Kasus: Dina punya 3 hari untuk menghafal 20 istilah anatomi. Kombinasi strategi mana yang paling masuk akal?",
        options: [
          "Membaca ulang catatan semalam sebelum ujian.",
          "Diagram berwarna, flashcard, dan menyebutkan istilah keras-keras, diulang beberapa hari.",
          "Menunggu sampai yakin 'gaya belajarku' apa.",
          "Mendengar rekaman sambil tidur."
        ],
        correctIndex: 1,
        timerSec: 75,
        okMsg: "Tepat! Menggabungkan jalur visual (diagram), auditori-verbal (mengucapkan), dan kinestetik/berjarak (flashcard beberapa hari) adalah kombinasi yang kuat.",
        badMsg: "Jawaban paling masuk akal adalah B: menggabungkan diagram berwarna, flashcard, mengucapkan istilah, dan diulang beberapa hari.",
        onNext: () => { state.stepIndex++; renderMission4Step(); }
      });
    } else if (qNum === 14) {
      renderM4_DropDown();
    } else {
      renderMCQ({
        missionKey: "misi4",
        tag: "Misi 4 • Ruang Strategi (Kombinasi) • Soal 15",
        tagClass: "kombinasi",
        discussionBanner: true,
        prompt: "Temanmu berkata, “Aku visual, jadi tidak perlu latihan soal.” Tanggapan mana yang paling tepat?",
        options: [
          "Setuju, cukup melihat gambar saja tanpa latihan.",
          "Gambar dan latihan soal bisa digabung; pilih strategi sesuai tugas, bukan satu label tetap.",
          "Kalau begitu kamu harus berhenti melihat diagram dan hanya mendengar audio.",
          "Latihan soal hanya untuk orang bertipe auditori."
        ],
        correctIndex: 1,
        timerSec: 60,
        okMsg: "Tepat sekali! Menggabungkan gambar dengan latihan mengingat tanpa catatan (dual coding + retrieval practice) meningkatkan pemahaman.",
        badMsg: "Tanggapan paling tepat adalah bahwa gambar dan latihan soal bisa digabung sesuai kebutuhan tugas, bukan terpaku pada satu label tetap.",
        onNext: () => { state.stepIndex++; renderMission4Step(); }
      });
    }
  }

  function renderM4_DropDown() {
    stage.innerHTML = `
      ${missionBannerHtml("misi4")}
      <div class="q-header">
        <span class="tag kombinasi">Misi 4 • Ruang Strategi (Kombinasi) • Soal 14</span>
        <span class="muted">Tipe: Drop-Down</span>
      </div>
      <div class="callout info"><strong>Aturan Misi 4:</strong> Skuad boleh berdiskusi 30 detik sebelum memilih jawaban!</div>
      <p class="q-title">Lengkapi pernyataan prinsip strategi belajar di bawah ini:</p>
      <div class="dropdown-sentence">
        Tidak ada satu cara belajar yang terbaik untuk
        <select id="dd1">
          <option value="">-- pilih --</option>
          <option value="semua">semua</option>
          <option value="sebagian kecil">sebagian kecil</option>
        </select>
        materi; strategi dapat
        <select id="dd2">
          <option value="">-- pilih --</option>
          <option value="dikombinasikan">dikombinasikan</option>
          <option value="dihindari">dihindari</option>
        </select>
        sesuai kebutuhan tugas.
      </div>
      <div class="actions-row">
        <button class="btn-primary" id="btnCheckDD">Periksa Jawaban</button>
      </div>
    `;

    const submit = (timedOut = false) => {
      const v1 = document.getElementById("dd1").value;
      const v2 = document.getElementById("dd2").value;
      const ok = !timedOut && v1 === "semua" && v2 === "dikombinasikan";
      recordResult("misi4", ok);
      if (ok) {
        const pts = awardPoints(100);
        playTone("ok");
        showModal({
          title: `Benar! (+${pts} poin)`,
          tone: "ok",
          bodyHtml: "<p>Tepat! Tidak ada satu cara belajar yang terbaik untuk <strong>semua</strong> materi; strategi dapat <strong>dikombinasikan</strong> sesuai kebutuhan tugas.</p>",
          onClose: () => { state.stepIndex++; renderMission4Step(); }
        });
      } else {
        playTone("bad");
        showModal({
          title: timedOut ? "Waktu Habis" : "Belum Tepat",
          tone: "warn",
          bodyHtml: "<p>Kalimat yang tepat: Tidak ada satu cara belajar yang terbaik untuk <strong>semua</strong> materi; strategi dapat <strong>dikombinasikan</strong> sesuai kebutuhan tugas.</p>",
          onClose: () => { state.stepIndex++; renderMission4Step(); }
        });
      }
    };

    document.getElementById("btnCheckDD").onclick = () => submit(false);
    startTimer(60, () => submit(true));
  }

  // ==================== SHARED MCQ RENDERER ====================
  function renderMCQ({ missionKey, tag, tagClass, prompt, options, correctIndex, timerSec, okMsg, badMsg, onNext, diagramPreview = false, includeRadio = false, discussionBanner = false }) {
    const letters = ["A", "B", "C", "D"];
    stage.innerHTML = `
      ${missionBannerHtml(missionKey)}
      <div class="q-header">
        <span class="tag ${tagClass}">${escapeHtml(tag)}</span>
        <span class="muted">Pilihan Ganda</span>
      </div>
      ${discussionBanner ? '<div class="callout info"><strong>Aturan Misi 4:</strong> Skuad boleh berdiskusi 30 detik sebelum menjawab!</div>' : ""}
      <div id="extraSlot"></div>
      ${diagramPreview ? '<div class="diagram-preview-wrap"><img src="assets/diagram_memori_lengkap.png" alt="Diagram Alur Memori" /></div>' : ""}
      <p class="q-title">${escapeHtml(prompt)}</p>
      <div class="options-grid">
        ${options.map((opt, idx) => `
          <button class="option-btn" data-idx="${idx}">
            <span class="option-letter">${letters[idx]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>
        `).join("")}
      </div>
    `;
    if (includeRadio) renderRadioBanner(document.getElementById("extraSlot"));
    const handleChoice = (idx, timedOut = false) => {
      const ok = !timedOut && idx === correctIndex;
      recordResult(missionKey, ok);
      if (ok) {
        const pts = awardPoints(100);
        playTone("ok");
        showModal({ title: `Benar! (+${pts} poin)`, tone: "ok", bodyHtml: `<p>${escapeHtml(okMsg)}</p>`, onClose: onNext });
      } else {
        playTone("bad");
        showModal({
          title: timedOut ? "Waktu Habis" : "Belum Tepat",
          tone: "warn",
          bodyHtml: `<p>${escapeHtml(badMsg)}</p>`,
          onClose: onNext
        });
      }
    };

    stage.querySelectorAll(".option-btn").forEach((btn) => {
      btn.onclick = () => handleChoice(Number(btn.dataset.idx), false);
    });
    startTimer(timerSec, () => handleChoice(-1, true));
    state.activeWrongIndices = options.map((_, i) => i).filter((i) => i !== correctIndex);
    updateHUD(hudMissionLabel.textContent, parseInt(progressBar.style.width, 10) || 10);
  }

  // ==================== MISSION CHECK, RECOVERY & KEY UNLOCK ====================
  function finishMission(missionKey, keySlug, keyLabel, threshold, onContinue) {
    stopTimer();
    const stat = state.missionStats[missionKey];
    const ratio = stat.total > 0 ? stat.correct / stat.total : 1;
    const pct = Math.round(ratio * 100);

    if (ratio >= threshold) {
      const isPerfect = stat.total > 0 && stat.correct === stat.total;
      let bonusHtml = "";
      if (isPerfect) {
        state.score += 100;
        bonusHtml = `
          <div class="perfect-banner">
            <span class="icon-badge amber">${getIcon("trophy")}</span>
            <div>
              <strong>PERFECT CLEAR! 100% AKURASI</strong>
              <span>Luar biasa! Skuadmu menjawab semua tantangan dengan sempurna (+100 Poin Bonus).</span>
            </div>
          </div>
        `;
      }
      state.keys[keySlug] = true;
      playTone(isPerfect ? "perfect" : "unlock");
      updateHUD(`${stat.name} Selesai`, parseInt(progressBar.style.width, 10) + 4);
      if (isPerfect) triggerPerfectLevelEffect(keySlug);
      showModal({
        title: isPerfect ? `🌟 ${keyLabel} Terbuka Sempurna!` : `🔓 ${keyLabel} Terbuka!`,
        tone: "ok",
        perfect: isPerfect,
        bodyHtml: `
          ${bonusHtml}
          <p>Akurasi skuad pada <strong>${escapeHtml(stat.name)}</strong>: <strong>${stat.correct}/${stat.total} (${pct}%)</strong> — melampaui ambang kelulusan!</p>
          <div class="callout ok">Jeda fasilitator (30–60 detik): bahas soal yang paling menantang, lalu lanjutkan ke pos berikutnya.</div>
        `,
        okText: "Lanjut ke Misi Berikutnya →",
        onClose: onContinue
      });
    } else {
      playTone("bad");
      showModal({
        title: `Akurasi ${pct}% — Perlu Pemulihan`,
        tone: "warn",
        bodyHtml: `
          <p>Akurasi skuad baru mencapai <strong>${stat.correct}/${stat.total} (${pct}%)</strong>.</p>
          <p>Sesuai aturan agensi, setelah berdiskusi dengan fasilitator, selesaikan <strong>2 soal pemulihan</strong> untuk membuka <strong>${escapeHtml(keyLabel)}</strong>.</p>
        `,
        okText: "Kerjakan 2 Soal Pemulihan",
        onClose: () => runRecovery(missionKey, keySlug, keyLabel, 0, onContinue)
      });
    }
  }

  function runRecovery(missionKey, keySlug, keyLabel, idx, onContinue) {
    const list = RECOVERY_BANK[missionKey];
    if (idx >= list.length) {
      state.missionStats[missionKey].recovered = true;
      state.keys[keySlug] = true;
      playTone("unlock");
      updateHUD(`${keyLabel} Terbuka`, parseInt(progressBar.style.width, 10) + 2);
      showModal({
        title: `🔓 ${keyLabel} Terbuka (Setelah Pemulihan)`,
        tone: "ok",
        bodyHtml: "<p>Hebat! Setelah pembahasan dan latihan pemulihan, skuadmu siap melanjutkan misi berikutnya.</p>",
        okText: "Lanjut →",
        onClose: onContinue
      });
      return;
    }

    const q = list[idx];
    const letters = ["A", "B", "C"];
    stage.innerHTML = `
      <span class="tag kombinasi">Soal Pemulihan ${idx + 1}/2 • ${escapeHtml(keyLabel)}</span>
      <p class="q-title">${escapeHtml(q.prompt)}</p>
      <div class="options-grid">
        ${q.options.map((o, i) => `
          <button class="option-btn" data-i="${i}">
            <span class="option-letter">${letters[i]}</span>
            <span>${escapeHtml(o)}</span>
          </button>
        `).join("")}
      </div>
    `;
    stage.querySelectorAll(".option-btn").forEach((btn) => {
      btn.onclick = () => {
        const chosen = Number(btn.dataset.i);
        const ok = chosen === q.correct;
        playTone(ok ? "ok" : "bad");
        showModal({
          title: ok ? "Tepat!" : "Pembahasan",
          tone: ok ? "ok" : "warn",
          bodyHtml: `<p>${escapeHtml(q.feedback)}</p>`,
          onClose: () => runRecovery(missionKey, keySlug, keyLabel, idx + 1, onContinue)
        });
      };
    });
  }

  // ==================== TAHAP 5: DEBRIEF & BRANKAS TERBUKA ====================
  function renderDebrief() {
    state.currentView = "debrief";
    stopTimer();
    const keyCount = Object.values(state.keys).filter(Boolean).length;
    const badgeTitle =
      keyCount === 4 ? "Agen Master Strategi" :
      keyCount >= 2 ? "Agen Penjelajah" : "Agen Magang";

    updateHUD("Tahap 5: Brankas Terbuka & Debrief", 100);
    if (keyCount === 4) {
      playTone("perfect");
      triggerPerfectLevelEffect("kombinasi");
    } else {
      playTone("unlock");
    }

    const rowsHtml = Object.values(state.missionStats).map((m) => {
      const pct = m.total > 0 ? Math.round((m.correct / m.total) * 100) : 0;
      return `
        <tr>
          <td>${escapeHtml(m.name)}</td>
          <td>${m.total > 0 ? `${m.correct} / ${m.total} (${pct}%)` : "Belum dikerjakan"}</td>
          <td>${m.recovered ? "Terbuka via Pemulihan" : (m.total > 0 ? "Lulus Langsung" : "-")}</td>
        </tr>
      `;
    }).join("");

    stage.innerHTML = `
      <div class="hero-grid">
        <div>
          <span class="tag kombinasi">Tahap 5 • Brankas Terbuka & Refleksi</span>
          <h2>${keyCount === 4 ? "Brankas Strategi Berhasil Dibuka!" : "Misi Selesai!"}</h2>
          <div class="badge-banner">
            <small>PENGHARGAAN SKUAD (${escapeHtml(state.squadName)})</small>
            <h3 class="inline-title" style="justify-content:center;">${getIcon("trophy")} ${badgeTitle}</h3>
            <div>${keyCount} dari 4 Kunci Terkumpul • Total Skor: <strong>${state.score}</strong></div>
          </div>
          <p>
            <strong>Cetak Biru Belajar Efektif:</strong> Tidak ada satu gaya belajar tetap yang membatasi kemampuanmu. Gabungkan jalur visual, auditori, dan latihan aktif sesuai jenis materi!
          </p>
        </div>
        <div>
          <div class="vault-frame">
            <img class="hero-img" src="assets/backdrop_brankas_terbuka.png" alt="Brankas Strategi Terbuka" />
            <div class="vault-status-pill">${getIcon("unlock")} CETAK BIRU TERBUKA</div>
          </div>
        </div>
      </div>

      <h3 class="inline-title" style="margin-top:20px;">${getIcon("chart")} Laporan Akurasi Skuad (Bahan Debrief Kelas)</h3>
      <table class="report-table">
        <thead>
          <tr><th>Misi / Jalur</th><th>Akurasi</th><th>Status Kunci</th></tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>

      <div class="setup-card">
        <h3>💬 Refleksi Metakognisi (Soal 16 & 17)</h3>
        <div class="form-row">
          <label for="pollHelpful">Soal 16 (Poll): Strategi mana yang paling terasa membantu di game ini?</label>
          <select id="pollHelpful">
            <option value="">-- Pilih strategi --</option>
            <option value="Visual (diagram & kode warna)">Visual (diagram & kode warna)</option>
            <option value="Auditori (audio chunking & menjelaskan ulang)">Auditori (audio chunking & menjelaskan ulang)</option>
            <option value="Kinestetik / Praktik (latihan mengingat, flashcard, susun kartu)">Kinestetik / Praktik (latihan mengingat, flashcard, susun kartu)</option>
            <option value="Kombinasi beberapa strategi">Kombinasi beberapa strategi</option>
          </select>
        </div>
        <div class="form-row">
          <label for="openPlan">Soal 17 (Rencana Nyata): Strategi apa yang akan kamu coba minggu ini, dan untuk tugas apa?</label>
          <textarea id="openPlan" rows="2" placeholder="Contoh: Saya akan memakai diagram berkode warna dan latihan mengingat tanpa catatan untuk mata kuliah Psikologi Pendidikan..."></textarea>
        </div>
      </div>

      <div class="actions-row">
        <button class="btn-success" id="btnExportReport">${getIcon("download")} Unduh Laporan Sesi (.txt)</button>
        <button class="btn-secondary" id="btnPrintReport">${getIcon("print")} Cetak Halaman Laporan</button>
        <button class="btn-primary" id="btnPlayAgain">${getIcon("refresh")} Main Lagi</button>
      </div>
    `;

    document.getElementById("btnExportReport").onclick = () => {
      state.polls.finalHelpful = document.getElementById("pollHelpful").value || "-";
      state.polls.finalPlan = document.getElementById("openPlan").value.trim() || "-";
      const lines = [
        "=== LAPORAN SESI STUDY SQUAD: OPERASI BRANKAS STRATEGI ===",
        `Nama Skuad : ${state.squadName}`,
        `Total Skor : ${state.score}`,
        `Total Kunci: ${keyCount}/4`,
        `Lencana    : ${badgeTitle}`,
        "",
        "--- Akurasi Per Misi ---",
        ...Object.values(state.missionStats).map((m) => {
          const pct = m.total > 0 ? Math.round((m.correct / m.total) * 100) : 0;
          return `${m.name}: ${m.correct}/${m.total} (${pct}%)`;
        }),
        "",
        "--- Refleksi ---",
        `Kebiasaan awal (Poll 0): ${state.polls.initialHabit}`,
        `Penjelasan chunking (Soal 8): ${state.polls.audioSelfCheck}`,
        `Strategi paling membantu (Poll 16): ${state.polls.finalHelpful}`,
        `Rencana minggu ini (Soal 17): ${state.polls.finalPlan}`
      ];
      const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `Laporan_${state.squadName.replace(/\s+/g, "_")}.txt`;
      a.click();
    };

    document.getElementById("btnPrintReport").onclick = () => window.print();
    document.getElementById("btnPlayAgain").onclick = () => resetGame();
  }

  // ==================== POWER-UPS & FACILITATOR CONTROLS ====================
  document.getElementById("puDouble").onclick = () => {
    if (state.powerUps.double <= 0 || state.doubleActive) return;
    state.powerUps.double -= 1;
    state.doubleActive = true;
    playTone("ok");
    updateHUD(hudMissionLabel.textContent, parseInt(progressBar.style.width, 10) || 0);
  };

  document.getElementById("puEliminate").onclick = () => {
    if (state.powerUps.eliminate <= 0 || state.activeWrongIndices.length === 0) return;
    const pickIdx = state.activeWrongIndices.shift();
    const target = stage.querySelector(`.option-btn[data-idx="${pickIdx}"]`);
    if (!target) return;
    state.powerUps.eliminate -= 1;
    target.classList.add("eliminated");
    target.disabled = true;
    playTone("ok");
    updateHUD(hudMissionLabel.textContent, parseInt(progressBar.style.width, 10) || 0);
  };

  document.getElementById("puTime").onclick = () => {
    if (state.powerUps.time <= 0 || !state.timerId) return;
    state.powerUps.time -= 1;
    state.timeLeft += 20;
    hudTimer.textContent = `${state.timeLeft}d`;
    hudTimerBox.classList.remove("warning");
    playTone("ok");
    updateHUD(hudMissionLabel.textContent, parseInt(progressBar.style.width, 10) || 0);
  };

  document.getElementById("btnSoundToggle").onclick = (e) => {
    state.soundEnabled = !state.soundEnabled;
    e.currentTarget.innerHTML = getIcon(state.soundEnabled ? "soundOn" : "soundOff");
  };

  document.getElementById("btnFacilitator").onclick = () => {
    document.getElementById("facCodeWord").value = state.codeWord;
    facilitatorBackdrop.classList.remove("hidden");
  };

  document.getElementById("btnCloseFacilitator").onclick = () => {
    state.codeWord = document.getElementById("facCodeWord").value.trim() || "CHUNK30";
    facilitatorBackdrop.classList.add("hidden");
  };

  facilitatorBackdrop.querySelectorAll("[data-jump]").forEach((btn) => {
    btn.onclick = () => {
      state.codeWord = document.getElementById("facCodeWord").value.trim() || "CHUNK30";
      facilitatorBackdrop.classList.add("hidden");
      const target = btn.dataset.jump;
      if (target === "start") renderStart();
      else if (target === "briefing") renderBriefing();
      else if (target === "misi1") startMission1();
      else if (target === "misi2") startMission2();
      else if (target === "misi3") startMission3();
      else if (target === "misi4") startMission4();
      else if (target === "debrief") renderDebrief();
    };
  });

  function resetGame() {
    stopTimer();
    state.score = 0;
    state.keys = { visual: false, auditori: false, kinestetik: false, kombinasi: false };
    state.powerUps = { double: 1, eliminate: 1, time: 1 };
    state.doubleActive = false;
    Object.values(state.missionStats).forEach((m) => { m.correct = 0; m.total = 0; m.recovered = false; });
    renderStart();
  }

  document.getElementById("btnResetGame").onclick = () => {
    facilitatorBackdrop.classList.add("hidden");
    resetGame();
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Boot
  renderStart();
})();
