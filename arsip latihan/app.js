// Data & Konfigurasi Program Latihan Pencak Silat

const LEVEL_CONFIG = {
  pemula: {
    label: "Pemula",
    repScale: 0.75,
    intensity: "Ringan - Sedang",
    restNote: "Istirahat 45-60 detik antar set"
  },
  menengah: {
    label: "Menengah",
    repScale: 1.0,
    intensity: "Sedang - Tinggi",
    restNote: "Istirahat 30-45 detik antar set"
  },
  atlet: {
    label: "Atlet / Prestasi",
    repScale: 1.3,
    intensity: "Tinggi (Kompetisi)",
    restNote: "Istirahat 20-30 detik antar set"
  }
};

const CATEGORY_CONFIG = {
  tanding: {
    label: "Tanding (Laga)",
    warmup: [
      { name: "Jogging & Langkah Pola 8 Penjuru", baseReps: 5, unit: "menit", detail: "Pemanasan ritmis dengan perubahan arah cepat." },
      { name: "Mobilitas Pinggul & Sendi Lutut", baseReps: 12, unit: "hitungan/sisi", detail: "Ayunan kaki depan-samping untuk kesiapan tendangan." }
    ],
    main: [
      { name: "Kombinasi Pukulan Depan + Tendangan Sabit", baseReps: 20, unit: "kali/sisi", detail: "Jaga kuda-kuda tetap rendah dan tangan kembali ke posisi pasang." },
      { name: "Elakan Bawah & Serangan Balik Tendangan T", baseReps: 15, unit: "kali/sisi", detail: "Latih refleks menghindar lalu balas cepat dalam 1 tempo." },
      { name: "Tangkapan Tendangan & Teknik Sapuan/Bantingan", baseReps: 12, unit: "kali/sisi", detail: "Gunakan samsak atau pasangan; fokus pada kuncian keseimbangan." },
      { name: "Shadow Silat 3 Babak", baseReps: 3, unit: "babak (2 mnt)", detail: "Gunakan timer tanding IPSI untuk simulasi tempo pertandingan." }
    ],
    conditioning: [
      { name: "Interval Tendangan Cepat di Target/Pecing", baseReps: 30, unit: "detik × 4 set", detail: "Tendangan sabit bergantian kiri-kanan secepat mungkin." },
      { name: "Plank + Squat Jump Kuda-Kuda", baseReps: 15, unit: "repetisi × 3 set", detail: "Bangun daya ledak tungkai dan stabilitas inti." }
    ]
  },
  seni: {
    label: "Seni (Tunggal / Ganda / Regu)",
    warmup: [
      { name: "Pemanasan Sendi Leher, Bahu & Pergelangan", baseReps: 10, unit: "hitungan", detail: "Memastikan kelenturan gerak tangan kosong maupun senjata." },
      { name: "Peregangan Kuda-Kuda Tengah & Samping", baseReps: 30, unit: "detik/sisi", detail: "Tahan posisi rendah dengan punggung tegak." }
    ],
    main: [
      { name: "Pengulangan Jurus Baku (1-7 atau 8-14)", baseReps: 4, unit: "rangkaian", detail: "Perhatikan ketegasan sikap, pandangan mata, dan akurasi arah." },
      { name: "Kualitas Kuda-Kuda & Transisi Langkah", baseReps: 16, unit: "perpindahan", detail: "Jaga ketinggian pinggul stabil tanpa naik-turun berlebihan." },
      { name: "Penghayatan Irama & Pernapasan Jurus", baseReps: 3, unit: "siklus penuh", detail: "Sinkronkan tenaga ledak dengan embusan napas di akhir gerak." },
      { name: "Evaluasi Waktu Tampil (Target 3 Menit)", baseReps: 2, unit: "kali rekam/hitung", detail: "Gunakan preset timer jurus seni untuk menjaga konsistensi tempo." }
    ],
    conditioning: [
      { name: "Isometric Wall Sit / Tahan Kuda-Kuda", baseReps: 45, unit: "detik × 3 set", detail: "Memperkuat ketahanan otot paha untuk penampilan penuh 3 menit." },
      { name: "Latihan Keseimbangan Satu Kaki (Sikap Pasang)", baseReps: 30, unit: "detik/kaki", detail: "Tahan posisi angkat lutut atau tendangan lurus dengan kontrol penuh." }
    ]
  },
  fisik: {
    label: "Fisik & Kondisi (HIIT)",
    warmup: [
      { name: "Skipping / Lompat Tali", baseReps: 4, unit: "menit", detail: "Tingkatkan detak jantung bertahap dan kelincahan pergelangan kaki." },
      { name: "Lunges Putar Pinggang", baseReps: 12, unit: "kali/sisi", detail: "Aktifkan otot paha, pinggul, dan punggung bawah." }
    ],
    main: [
      { name: "HIIT Kombinasi Pukulan Bandul & Lurus", baseReps: 40, unit: "detik × 5 set", detail: "Intensitas maksimal, istirahat 20 detik antar set." },
      { name: "Burpee + Tendangan Lurus (Ap Chagi / Depan)", baseReps: 12, unit: "repetisi × 4 set", detail: "Melatih transisi bangun cepat dari jatuhan ke serangan." },
      { name: "Agility Ladder / Footwork Zig-Zag", baseReps: 6, unit: "lintasan", detail: "Pijakan ujung kaki, fokus kecepatan masuk-keluar jarak serang." }
    ],
    conditioning: [
      { name: "Russian Twist & Hollow Hold", baseReps: 20, unit: "repetisi × 3 set", detail: "Penguatan otot perut untuk menahan benturan dan memutar pinggul." },
      { name: "Sprint Pendek / Shuttle Run 10 Meter", baseReps: 6, unit: "putaran", detail: "Simulasi ledakan kecepatan antar serangan." }
    ]
  },
  dasar: {
    label: "Teknik Dasar & Keseimbangan",
    warmup: [
      { name: "Senam Pagi & Peregangan Statis-Dinamis", baseReps: 5, unit: "menit", detail: "Fokus kelenturan hamstring, pangkal paha, dan bahu." },
      { name: "Latihan Jatuhan (Ukemi) Dasar Ringan", baseReps: 10, unit: "kali", detail: "Dagu menempel ke dada saat jatuh ke samping/belakang di matras." }
    ],
    main: [
      { name: "6 Jenis Kuda-Kuda Dasar (Tengah, Depan, Belakang, Samping, Silang)", baseReps: 20, unit: "detik/posisi", detail: "Cek distribusi berat badan dan posisi telapak kaki." },
      { name: "Teknik Pukulan Lurus, Tegak, Bandul, dan Melingkar", baseReps: 25, unit: "kali/tangan", detail: "Putar pinggul untuk menambah jangkauan dan tenaga." },
      { name: "Tendangan Lurus, Sabit, dan Tendangan T", baseReps: 15, unit: "kali/kaki", detail: "Tarik kembali lutut (recoil) setelah mengenai sasaran." },
      { name: "Tangkisan Dalam, Luar, Atas, dan Bawah", baseReps: 20, unit: "kali/sisi", detail: "Gunakan lengan bawah bagian tulang hasta, bukan pergelangan." }
    ],
    conditioning: [
      { name: "Push-up Kepalan (Knuckle Push-up) / Biasa", baseReps: 12, unit: "repetisi × 3 set", detail: "Menjaga pergelangan tangan lurus dan kuat saat memukul." },
      { name: "Sit-up & Back-up", baseReps: 15, unit: "repetisi × 3 set", detail: "Seimbangkan kekuatan otot depan dan punggung." }
    ]
  }
};

const COOLDOWN_DRILLS = [
  { name: "Peregangan Hamstring, Pinggul & Punggung", duration: "4 menit", detail: "Tahan tiap regangan 20-30 detik tanpa memantul." },
  { name: "Latihan Pernapasan Diafragma & Meditasi Singkat", duration: "3 menit", detail: "Tarik napas 4 detik melalui hidung, embuskan perlahan 6 detik." }
];

const WEEKLY_SCHEDULE = [
  { day: "Senin", focus: "Teknik Dasar & Kuda-Kuda", desc: "Pemantapan kuda-kuda, pukulan, tendangan, dan kelincahan langkah." },
  { day: "Selasa", focus: "Fisik & Daya Ledak (HIIT)", desc: "Latihan interval, kekuatan tungkai, core, dan kecepatan reaksi." },
  { day: "Rabu", focus: "Taktik Tanding / Jurus Seni", desc: "Aplikasi kombinasi serangan-elakan atau penghalusan jurus baku." },
  { day: "Kamis", focus: "Pemulihan Aktif & Kelenturan", desc: "Stretching mendalam, mobilitas pinggul, kardio ringan 20 menit." },
  { day: "Jumat", focus: "Simulasi Babak / Sparring Ringan", desc: "Penerapan teknik dalam 3 babak timer IPSI dengan evaluasi jarak." },
  { day: "Sabtu", focus: "Stamina & Evaluasi Mingguan", desc: "Latihan sasaran (pecing/samsak) dan catatan perkembangan teknik." },
  { day: "Minggu", focus: "Istirahat Total", desc: "Pemulihan otot, hidrasi cukup, dan tidur berkualitas." }
];

const TECHNIQUE_GUIDE = [
  { title: "Kuda-Kuda Tengah & Depan", desc: "Jaga pusat gravitasi rendah, lutut tidak melewati ujung jari kaki secara ekstrem, dan pandangan lurus ke lawan." },
  { title: "Tendangan Sabit", desc: "Putar kaki tumpu sekitar 90–135 derajat, gunakan punggung kaki untuk sasaran perut/rusuk, lalu tarik cepat (recoil)." },
  { title: "Tendangan T", desc: "Angkat lutut ke samping sebelum meluruskan tumit/pisau kaki; jaga tubuh tetap seimbang dengan tangan pelindung." },
  { title: "Elakan & Langkah Pola", desc: "Hindari serangan dengan menggeser sumbu tubuh atau melangkah serong agar langsung berada di sudut serang balik." },
  { title: "Tangkisan & Bantingan", desc: "Tangkisan berfungsi membelokkan arah tenaga lawan sebelum masuk ke teknik tangkapan atau sapuan." }
];

const TIMER_PRESETS = {
  tanding: { label: "Tanding IPSI", rounds: 3, workSec: 120, restSec: 60 },
  hiit: { label: "HIIT Pukulan & Tendangan", rounds: 6, workSec: 40, restSec: 20 },
  jurus: { label: "Latihan Jurus Seni", rounds: 3, workSec: 180, restSec: 45 }
};

const STORAGE_KEY = "silat_training_state_v1";

// State Aplikasi
const state = {
  level: "menengah",
  category: "tanding",
  duration: 60,
  completedIds: new Set(),
  timer: {
    presetKey: "tanding",
    round: 1,
    isWork: true,
    finished: false,
    remainingSec: TIMER_PRESETS.tanding.workSec,
    isRunning: false,
    intervalId: null
  }
};

// Audio Beep sederhana menggunakan Web Audio API (tanpa file eksternal)
function playBeep(frequency = 880, durationMs = 180) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = frequency;
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationMs / 1000);
  } catch {
    // Abaikan jika browser memblokir audio otomatis
  }
}

function saveState() {
  const payload = {
    level: state.level,
    category: state.category,
    duration: state.duration,
    completedIds: Array.from(state.completedIds)
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (LEVEL_CONFIG[parsed.level]) state.level = parsed.level;
    if (CATEGORY_CONFIG[parsed.category]) state.category = parsed.category;
    if ([30, 45, 60, 90].includes(Number(parsed.duration))) state.duration = Number(parsed.duration);
    if (Array.isArray(parsed.completedIds)) state.completedIds = new Set(parsed.completedIds);
  } catch {
    // Gunakan default jika localStorage rusak
  }
}

function scaleValue(baseReps, levelKey, durationMin) {
  const levelFactor = LEVEL_CONFIG[levelKey].repScale;
  const durationFactor = durationMin / 60;
  return Math.max(1, Math.round(baseReps * levelFactor * durationFactor));
}

function buildSessionPhases(levelKey, categoryKey, durationMin) {
  const cat = CATEGORY_CONFIG[categoryKey];
  const warmupMin = Math.max(6, Math.round(durationMin * 0.15));
  const mainMin = Math.round(durationMin * 0.5);
  const condMin = Math.round(durationMin * 0.22);
  const coolMin = Math.max(5, durationMin - warmupMin - mainMin - condMin);

  const mapDrills = (list, phasePrefix) =>
    list.map((item, idx) => ({
      id: `${categoryKey}-${phasePrefix}-${idx}`,
      name: item.name,
      target: `${scaleValue(item.baseReps, levelKey, durationMin)} ${item.unit}`,
      detail: item.detail
    }));

  return [
    { title: "Fase 1: Pemanasan & Mobilitas", duration: `${warmupMin} menit`, drills: mapDrills(cat.warmup, "warm") },
    { title: `Fase 2: Materi Inti (${cat.label})`, duration: `${mainMin} menit`, drills: mapDrills(cat.main, "main") },
    { title: "Fase 3: Pengkondisian Fisik", duration: `${condMin} menit`, drills: mapDrills(cat.conditioning, "cond") },
    {
      title: "Fase 4: Pendinginan & Pernapasan",
      duration: `${coolMin} menit`,
      drills: COOLDOWN_DRILLS.map((item, idx) => ({
        id: `${categoryKey}-cool-${idx}`,
        name: item.name,
        target: item.duration,
        detail: item.detail
      }))
    }
  ];
}

function updateProgressUI(totalDrills) {
  const completedCount = state.completedIds.size;
  const pct = totalDrills === 0 ? 0 : Math.min(100, Math.round((completedCount / totalDrills) * 100));
  document.getElementById("progressPercent").textContent = `${pct}%`;
}

function renderSummary() {
  const level = LEVEL_CONFIG[state.level];
  const category = CATEGORY_CONFIG[state.category];
  const container = document.getElementById("programSummary");

  container.innerHTML = `
    <span class="summary-chip">Tingkat: <strong>${level.label}</strong></span>
    <span class="summary-chip">Fokus: <strong>${category.label}</strong></span>
    <span class="summary-chip">Durasi: <strong>${state.duration} menit</strong></span>
    <span class="summary-chip">Intensitas: <strong>${level.intensity}</strong></span>
    <span class="summary-chip">${level.restNote}</span>
  `;
}

function renderSession() {
  const phases = buildSessionPhases(state.level, state.category, state.duration);
  const container = document.getElementById("sessionContainer");
  container.innerHTML = "";

  const validIds = new Set();
  phases.forEach((phase) => {
    const block = document.createElement("article");
    block.className = "phase-block";

    const header = document.createElement("div");
    header.className = "phase-header";
    header.innerHTML = `
      <span class="phase-title">${phase.title}</span>
      <span class="phase-duration">${phase.duration}</span>
    `;
    block.appendChild(header);

    const list = document.createElement("ul");
    list.className = "drill-list";

    phase.drills.forEach((drill) => {
      validIds.add(drill.id);
      const isDone = state.completedIds.has(drill.id);

      const li = document.createElement("li");
      li.className = `drill-item${isDone ? " done" : ""}`;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = drill.id;
      checkbox.checked = isDone;
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) {
          state.completedIds.add(drill.id);
        } else {
          state.completedIds.delete(drill.id);
        }
        li.classList.toggle("done", checkbox.checked);
        saveState();
        updateProgressUI(validIds.size);
      });

      const label = document.createElement("label");
      label.setAttribute("for", drill.id);
      label.innerHTML = `
        <div class="drill-name">${drill.name} • <span style="color: var(--gold);">${drill.target}</span></div>
        <div class="drill-detail">${drill.detail}</div>
      `;

      li.appendChild(checkbox);
      li.appendChild(label);
      list.appendChild(li);
    });

    block.appendChild(list);
    container.appendChild(block);
  });

  // Bersihkan ID checklist lama yang tidak ada di program aktif
  state.completedIds.forEach((id) => {
    if (!validIds.has(id)) state.completedIds.delete(id);
  });
  saveState();
  updateProgressUI(validIds.size);
}

function renderSidePanels() {
  const weeklyEl = document.getElementById("weeklySchedule");
  weeklyEl.innerHTML = WEEKLY_SCHEDULE.map(
    (item) => `
      <div class="weekly-item">
        <div class="weekly-day">
          <span>${item.day}</span>
          <span class="weekly-focus">${item.focus}</span>
        </div>
        <p class="weekly-desc">${item.desc}</p>
      </div>
    `
  ).join("");

  const techEl = document.getElementById("techniqueGuide");
  techEl.innerHTML = TECHNIQUE_GUIDE.map(
    (item) => `
      <div class="technique-item">
        <div class="technique-title">${item.title}</div>
        <p class="technique-desc">${item.desc}</p>
      </div>
    `
  ).join("");
}

// Logika Timer Babak
function formatClock(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function renderTimer() {
  const preset = TIMER_PRESETS[state.timer.presetKey];
  const phaseEl = document.getElementById("timerPhase");
  const clockEl = document.getElementById("timerClock");
  const metaEl = document.getElementById("timerMeta");
  const startBtn = document.getElementById("startPauseBtn");

  if (state.timer.finished) {
    phaseEl.textContent = "SESI SELESAI";
    phaseEl.classList.add("rest");
  } else if (!state.timer.isRunning && state.timer.round === 1 && state.timer.isWork && state.timer.remainingSec === preset.workSec) {
    phaseEl.textContent = "SIAP LATIHAN";
    phaseEl.classList.remove("rest");
  } else if (state.timer.isWork) {
    phaseEl.textContent = "BABAK AKTIF";
    phaseEl.classList.remove("rest");
  } else {
    phaseEl.textContent = "ISTIRAHAT";
    phaseEl.classList.add("rest");
  }

  clockEl.textContent = formatClock(state.timer.remainingSec);
  metaEl.textContent = `Babak ${state.timer.round} dari ${preset.rounds} • ${preset.label}`;
  startBtn.textContent = state.timer.isRunning ? "Jeda" : "Mulai";
}

function stopTimerInterval() {
  if (state.timer.intervalId) {
    clearInterval(state.timer.intervalId);
    state.timer.intervalId = null;
  }
  state.timer.isRunning = false;
}

function advanceTimerPhase() {
  const preset = TIMER_PRESETS[state.timer.presetKey];
  if (state.timer.isWork) {
    if (state.timer.round >= preset.rounds) {
      playBeep(523, 400);
      stopTimerInterval();
      state.timer.round = 1;
      state.timer.isWork = true;
      state.timer.finished = true;
      state.timer.remainingSec = preset.workSec;
      renderTimer();
      return;
    }
    state.timer.isWork = false;
    state.timer.remainingSec = preset.restSec;
    playBeep(660, 220);
  } else {
    state.timer.round += 1;
    state.timer.isWork = true;
    state.timer.remainingSec = preset.workSec;
    playBeep(880, 260);
  }
  state.timer.finished = false;
  renderTimer();
}

function toggleTimer() {
  if (state.timer.isRunning) {
    stopTimerInterval();
    renderTimer();
    return;
  }

  playBeep(880, 140);
  state.timer.finished = false;
  state.timer.isRunning = true;
  state.timer.intervalId = setInterval(() => {
    if (state.timer.remainingSec > 1) {
      state.timer.remainingSec -= 1;
      if (state.timer.remainingSec === 10 && state.timer.isWork) {
        playBeep(1046, 120);
      }
      renderTimer();
    } else {
      advanceTimerPhase();
    }
  }, 1000);
  renderTimer();
}

function resetTimer(presetKey = state.timer.presetKey) {
  stopTimerInterval();
  state.timer.presetKey = presetKey;
  state.timer.round = 1;
  state.timer.isWork = true;
  state.timer.finished = false;
  state.timer.remainingSec = TIMER_PRESETS[presetKey].workSec;
  renderTimer();
}

function setupTabs() {
  const tabBtns = document.querySelectorAll(".tab-btn");
  const weeklyPanel = document.getElementById("weeklyPanel");
  const techPanel = document.getElementById("techniquesPanel");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      const showWeekly = btn.dataset.tab === "weekly";
      weeklyPanel.hidden = !showWeekly;
      techPanel.hidden = showWeekly;
    });
  });
}

function init() {
  loadState();

  const levelSelect = document.getElementById("levelSelect");
  const categorySelect = document.getElementById("categorySelect");
  const durationSelect = document.getElementById("durationSelect");

  levelSelect.value = state.level;
  categorySelect.value = state.category;
  durationSelect.value = String(state.duration);

  document.getElementById("programForm").addEventListener("submit", (e) => {
    e.preventDefault();
    state.level = levelSelect.value;
    state.category = categorySelect.value;
    state.duration = Number(durationSelect.value);
    state.completedIds.clear();
    saveState();
    renderSummary();
    renderSession();
  });

  document.getElementById("resetChecklistBtn").addEventListener("click", () => {
    state.completedIds.clear();
    saveState();
    renderSession();
  });

  document.getElementById("timerPreset").addEventListener("change", (e) => {
    resetTimer(e.target.value);
  });
  document.getElementById("startPauseBtn").addEventListener("click", toggleTimer);
  document.getElementById("nextPhaseBtn").addEventListener("click", advanceTimerPhase);
  document.getElementById("resetTimerBtn").addEventListener("click", () => resetTimer());

  setupTabs();
  renderSummary();
  renderSession();
  renderSidePanels();
  renderTimer();
}

document.addEventListener("DOMContentLoaded", init);
