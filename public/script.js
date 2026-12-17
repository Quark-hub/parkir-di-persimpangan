/* SUARA (Web Audio API) */
let ctx, bgm, muted = false;

function tone(freq, dur, type = "sine", vol = 0.11, delay = 0) {
  if (muted) return;
  ctx ||= new (window.AudioContext || window.webkitAudioContext)();
  ctx.resume();
  const t = ctx.currentTime + delay;
  const osc = ctx.createOscillator(), gain = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

const click = () => tone(520, 0.08, "triangle");

function startBgm() {
  if (bgm) return;
  const chords = [[220, 261.63, 329.63], [174.61, 220, 261.63], [196, 246.94, 293.66], [164.81, 246.94, 329.63]];
  let step = 0;
  const play = () => chords[step++ % 4].forEach((f) => tone(f, 2.3, "sine", 0.022));
  play();
  bgm = setInterval(play, 2600);
}

/* INDIKATOR */
const rupiah = (n) => `Rp${n.toLocaleString("id-ID")}`;
const STATS = {
  time: { label: "Waktu", icon: "⏱️", start: 900, max: 900, format: (n) => `${n} detik` },
  money: { label: "Uang", icon: "💰", start: 50000, max: 50000, format: rupiah },
  integrity: { label: "Integritas", icon: "🛡️", start: 60, max: 100, format: (n) => `${n} poin` }
};
const delta = (key, n) => (n > 0 ? "+" : "-") + STATS[key].format(Math.abs(n));

const BADGES = {
  good: ["Keputusan Etis & Patuh Hukum", () => { tone(523.25, 0.15, "sine", 0.12); tone(659.25, 0.2, "sine", 0.12, 0.09); }],
  warn: ["Dilema / Kompromi", click],
  bad: ["Berisiko Etika & Hukum", () => { tone(250, 0.16, "sawtooth", 0.08); tone(190, 0.22, "sawtooth", 0.08, 0.11); }]
};

/* [nilai minimal, predikat, judul, ringkasan] */
const ENDINGS = [
  [80, "Predikat Tertinggi • Mahasiswa Berintegritas", "Agen Perubahan Ruang Publik Medan",
    "Kamu mampu menjaga integritas, empati sosial, dan kepatuhan terhadap aturan lalu lintas maupun Perda Kota Medan meski berada di bawah tekanan waktu dan situasi lapangan yang rumit."],
  [55, "Predikat Menengah • Pengendara Realistis", "Berusaha Tertib di Tengah Dilema",
    "Kamu memahami aturan dasar dan berusaha menghindari pelanggaran berat, namun sesekali memilih kompromi praktis saat terburu-buru atau menghindari konflik. Konsistensi kecil akan memperkuat dampak positif di jalan raya."],
  [0, "Predikat Evaluasi • Perlu Refleksi Etika & Hukum", "Terjebak Praktik Permisif di Persimpangan",
    "Keputusanmu lebih sering memprioritaskan kecepatan dan kenyamanan sesaat sehingga praktik pungutan liar, pelanggaran rambu, maupun pengabaian hak pengguna jalan lain terus berulang."]
];

/* STATE & TAMPILAN */
const $ = (id) => document.getElementById(id);
const state = { mode: "all", list: [], index: 0, stats: {}, history: [] };

function show(screen) {
  document.querySelectorAll(".screen").forEach((el) => el.classList.toggle("active", el.id === `screen-${screen}`));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function updateHUD(deltas = {}) {
  for (const [key, { max, format }] of Object.entries(STATS)) {
    const value = state.stats[key], d = deltas[key];
    $(`val-${key}`).textContent = format(value);
    $(`bar-${key}`).style.width = `${(value / max) * 100}%`;
    $(`delta-${key}`).textContent = d ? delta(key, d) : "";
    $(`delta-${key}`).className = "stat-delta" + (d ? (d > 0 ? " show-pos" : " show-neg") : "");
  }
}

function reset() {
  state.list = ALL_SCENARIOS.filter((s) => state.mode === "all" || s.isCore);
  state.index = 0;
  state.history = [];
  for (const key in STATS) state.stats[key] = STATS[key].start;
  updateHUD();
}

function renderScenario() {
  const s = state.list[state.index], total = state.list.length;
  const color = ["#f59e0b", "#38bdf8", "#ef4444", "#10b981", "#a78bfa"][(s.id - 1) % 5];
  const image = { 8: 1, 9: 4 }[s.id] || s.id; // skenario 8 & 9 memakai gambar 1 & 4

  $("scene-counter").textContent = `Skenario ${state.index + 1} dari ${total}`;
  $("progress-fill").style.width = `${((state.index + 1) / total) * 100}%`;
  $("scene-topic-tag").textContent = s.topic;
  $("scene-art").innerHTML = `<img src="images/scene-${image}.webp" alt="">
    <span class="scene-badge" style="--accent: ${color}">${s.isCore ? "UTAMA" : "EKSPANSI"} #${s.id}</span>`;
  $("scene-location").textContent = s.location;
  $("scene-title").textContent = s.title;
  $("scene-desc").textContent = s.description;
  $("feedback-panel").classList.add("hidden");

  $("choices-container").replaceChildren(...s.choices.map((choice, i) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.innerHTML = `<span class="choice-key">${"ABC"[i]}</span><span class="choice-text">${choice.label}</span>`;
    btn.onclick = () => choose(choice, btn);
    return btn;
  }));
}

function choose(choice, selected) {
  document.querySelectorAll(".choice-btn").forEach((b) => (b.disabled = true));
  selected.classList.add("selected");

  for (const [key, n] of Object.entries(choice.effects)) {
    state.stats[key] = Math.max(0, Math.min(STATS[key].max, state.stats[key] + n));
  }
  updateHUD(choice.effects);
  state.history.push({ title: state.list[state.index].title, ...choice });

  const [badge, sound] = BADGES[choice.outcomeType];
  sound();
  $("feedback-badge").className = `feedback-badge ${choice.outcomeType}`;
  $("feedback-badge").textContent = badge;
  $("feedback-title").textContent = choice.outcomeTitle;
  $("feedback-ethics").textContent = choice.ethicsNote;
  $("feedback-law").textContent = choice.lawNote;
  $("feedback-deltas").innerHTML = Object.entries(choice.effects)
    .filter(([, n]) => n)
    .map(([key, n]) => `<span class="delta-chip ${n > 0 ? "pos" : "neg"}">${STATS[key].icon} ${STATS[key].label} ${delta(key, n)}</span>`)
    .join("");
  $("btn-next").textContent = state.index < state.list.length - 1
    ? "Lanjut ke Skenario Berikutnya →"
    : "Lihat Hasil & Refleksi Akhir →";
  $("feedback-panel").classList.remove("hidden");

  if (window.innerWidth <= 840) {
    setTimeout(() => $("feedback-panel").scrollIntoView({ behavior: "smooth", block: "nearest" }), 100);
  }
}

function showEnding() {
  [440, 554.37, 659.25, 880].forEach((f, i) => tone(f, 0.26, "triangle", 0.11, i * 0.1));
  const [, rank, title, summary] = ENDINGS.find(([min]) => state.stats.integrity >= min);
  $("ending-rank").textContent = rank;
  $("ending-title").textContent = title;
  $("ending-summary").textContent = summary;
  $("ending-stats").innerHTML = Object.entries(STATS)
    .map(([key, s]) => `<div class="ending-stat-card"><div class="label">${s.icon} Sisa ${s.label}</div><div class="score">${s.format(state.stats[key])}</div></div>`)
    .join("");
  $("decision-history").innerHTML = state.history
    .map((h, i) => `<li><strong>${i + 1}. ${h.title} — (${h.outcomeTitle})</strong><span>Pilihanmu: ${h.label}</span></li>`)
    .join("");
  $("score-form").reset();
  $("score-form").querySelector("button").disabled = false;
  $("link-admin").classList.add("hidden");
  $("score-status").textContent = "";
  loadScores();
  show("ending");
}

/* BACKEND */
async function loadScores() {
  try {
    const res = await fetch("/api/skor");
    if (!res.ok) throw new Error();
    const rows = await res.json();
    $("leaderboard").replaceChildren(...rows.map((r, i) => {
      const li = document.createElement("li");
      // textContent agar nama pemain tidak dibaca sebagai HTML
      li.textContent = `${i + 1}. ${r.nama}: ${r.integritas} poin, ${rupiah(r.uang)}, ${r.waktu} detik`;
      return li;
    }));
  } catch {
    $("score-status").textContent = "Papan peringkat tidak bisa dimuat. Jalankan server dengan npm start.";
  }
}

$("score-form").onsubmit = async (e) => {
  e.preventDefault();
  const button = e.target.querySelector("button");
  const { integrity, money, time } = state.stats;
  button.disabled = true;
  try {
    const res = await fetch("/api/skor", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nama: $("player-name").value, integritas: integrity, uang: money, waktu: time })
    });
    if (!res.ok) throw new Error();
    $("score-status").textContent = "Skor tersimpan.";
    $("link-admin").classList.remove("hidden");
    loadScores();
  } catch {
    button.disabled = false;
    $("score-status").textContent = "Skor gagal disimpan. Cek nama dan pastikan server berjalan.";
  }
};

/* TOMBOL */
function on(id, action) {
  $(id).onclick = () => { click(); action(); };
}

function start() {
  reset();
  renderScenario();
  show("game");
}

function toggleLaw(open) {
  $("law-modal").classList.toggle("hidden", !open);
  document.body.style.overflow = open ? "hidden" : "";
}

on("btn-start", () => { startBgm(); start(); });
on("btn-restart", start);
on("btn-home", () => { reset(); show("title"); });
on("btn-next", () => {
  if (state.index === state.list.length - 1) return showEnding();
  state.index++;
  updateHUD();
  renderScenario();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
["btn-law-modal", "btn-open-law-start", "btn-law-ending"].forEach((id) => on(id, () => toggleLaw(true)));
["btn-close-law", "btn-close-law-bottom"].forEach((id) => on(id, () => toggleLaw(false)));
$("law-modal").onclick = (e) => { if (e.target.id === "law-modal") toggleLaw(false); };
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !$("law-modal").classList.contains("hidden")) toggleLaw(false);
});

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.onclick = () => {
    click();
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
    state.mode = btn.dataset.mode;
  };
});

$("btn-audio").onclick = () => {
  muted = !muted;
  $("btn-audio").innerHTML = `${muted ? "🔇" : "🔊"} <span class="hide-xs">${muted ? "Mati" : "Suara"}</span>`;
  if (muted) {
    clearInterval(bgm);
    bgm = null;
  } else {
    startBgm();
    click();
  }
};
