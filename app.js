const express = require("express");
const path = require("path");
const crypto = require("crypto");
const { DatabaseSync } = require("node:sqlite");

/* ---------- KONFIGURASI ---------- */

const ADA_VERCEL = !!process.env.VERCEL;

// Password admin dibaca dari environment variable. Jangan ditulis langsung di kode.
// Di Vercel tidak ada password bawaan: kalau belum diatur, login admin dinonaktifkan.
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || (ADA_VERCEL ? "" : "admin123");
if (!process.env.ADMIN_PASSWORD) {
  console.warn(ADA_VERCEL
    ? "PERINGATAN: ADMIN_PASSWORD belum diatur, login admin dinonaktifkan."
    : "PERINGATAN: ADMIN_PASSWORD belum diatur, memakai 'admin123'. Ganti sebelum dipublikasikan!");
}
// Kunci untuk menandatangani token login admin (boleh diisi terpisah lewat SESSION_SECRET)
const SECRET = process.env.SESSION_SECRET || ADMIN_PASSWORD;

// Database: SQLite bawaan Node (node:sqlite), disimpan di file skor.db.
// Di Vercel hanya folder /tmp yang bisa ditulis, dan isinya tidak permanen.
const dbFile = process.env.DB_PATH || (ADA_VERCEL ? "/tmp/skor.db" : path.join(__dirname, "skor.db"));
const db = new DatabaseSync(dbFile);
db.exec(`
  CREATE TABLE IF NOT EXISTS hasil (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nama TEXT NOT NULL,
    integritas INTEGER NOT NULL,
    uang INTEGER NOT NULL,
    waktu INTEGER NOT NULL,
    tanggal TEXT DEFAULT CURRENT_TIMESTAMP
  );
  CREATE TABLE IF NOT EXISTS gagal_login (
    ip TEXT PRIMARY KEY,
    jumlah INTEGER NOT NULL,
    sampai INTEGER NOT NULL
  );
`);

// Bungkus handler: tangkap error supaya server tidak crash
const aman = (fn) => async (req, res, next) => {
  try {
    await fn(req, res, next);
  } catch (e) {
    console.error(e);
    res.status(500).json({ pesan: "Terjadi kesalahan di server." });
  }
};

const app = express();
app.set("trust proxy", true); // di balik proxy Vercel, ambil IP asli dari X-Forwarded-For
app.use(express.json());

// Halaman admin diakses lewat /admin (bukan /admin.html)
app.get("/admin.html", (req, res) => res.redirect(301, "/admin"));
app.get("/admin", (req, res) => res.sendFile(path.join(__dirname, "public", "admin.html")));

app.use(express.static(path.join(__dirname, "public"))); // frontend

/* ---------- SKOR (publik) ---------- */

// Ambil 10 skor terbaik
app.get("/api/skor", aman(async (req, res) => {
  const rows = db.prepare("SELECT nama, integritas, uang, waktu FROM hasil ORDER BY integritas DESC, uang DESC, waktu DESC LIMIT 10").all();
  res.json(rows.map((x) => ({ ...x })));
}));

// Simpan skor baru
app.post("/api/skor", aman(async (req, res) => {
  const { nama, integritas, uang, waktu } = req.body || {};
  const valid = typeof nama === "string" && nama.trim() &&
    [integritas, uang, waktu].every((n) => Number.isInteger(n) && n >= 0);
  if (!valid) return res.status(400).json({ pesan: "Data tidak valid" });

  db.prepare("INSERT INTO hasil (nama, integritas, uang, waktu) VALUES (?, ?, ?, ?)")
    .run(nama.trim().slice(0, 30), integritas, uang, waktu);
  res.status(201).json({ pesan: "Tersimpan" });
}));

/* ---------- ADMIN (butuh password) ---------- */

const SESI_MS = 2 * 60 * 60 * 1000;      // sesi login berlaku 2 jam
const MAKS_GAGAL = 5;                     // maksimal salah password
const BLOKIR_MS = 5 * 60 * 1000;          // lalu diblokir 5 menit

// Bandingkan dua string dengan aman (tahan serangan timing)
const sha = (s) => crypto.createHash("sha256").update(String(s)).digest();
const sama = (a, b) => crypto.timingSafeEqual(sha(a), sha(b));

// Token tanpa status di server: "<waktu-kedaluwarsa>.<tanda-tangan HMAC>".
// Jadi tetap valid walaupun request berikutnya dilayani instance Vercel yang berbeda.
const tandai = (isi) => crypto.createHmac("sha256", SECRET).update(isi).digest("base64url");
function buatToken() {
  const exp = String(Date.now() + SESI_MS);
  return `${exp}.${tandai(exp)}`;
}
function tokenValid(token) {
  const [exp, tanda] = String(token).split(".");
  if (!SECRET || !exp || !tanda || !sama(tanda, tandai(exp))) return false;
  return Number(exp) > Date.now();
}

function wajibAdmin(req, res, next) {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  if (!tokenValid(token)) return res.status(401).json({ pesan: "Sesi tidak valid. Silakan login lagi." });
  next();
}

app.post("/api/admin/login", aman(async (req, res) => {
  if (!ADMIN_PASSWORD) return res.status(503).json({ pesan: "Login admin belum diaktifkan (ADMIN_PASSWORD belum diatur)." });

  const ip = req.ip || "tidak-diketahui";
  const baris = db.prepare("SELECT jumlah, sampai FROM gagal_login WHERE ip = ?").get(ip);
  const catatan = baris ? { jumlah: Number(baris.jumlah), sampai: Number(baris.sampai) } : null;

  if (catatan && catatan.sampai > Date.now()) {
    return res.status(429).json({ pesan: "Terlalu banyak percobaan. Coba lagi beberapa menit lagi." });
  }

  const { password } = req.body || {};
  if (typeof password !== "string" || !sama(password, ADMIN_PASSWORD)) {
    const masaBlokirSelesai = catatan && catatan.sampai > 0 && catatan.sampai <= Date.now();
    const jumlah = (masaBlokirSelesai ? 0 : catatan?.jumlah || 0) + 1;
    const sampai = jumlah >= MAKS_GAGAL ? Date.now() + BLOKIR_MS : 0;
    db.prepare("INSERT INTO gagal_login (ip, jumlah, sampai) VALUES (?, ?, ?) ON CONFLICT(ip) DO UPDATE SET jumlah = excluded.jumlah, sampai = excluded.sampai")
      .run(ip, jumlah, sampai);
    return res.status(401).json({ pesan: "Password salah." });
  }

  db.prepare("DELETE FROM gagal_login WHERE ip = ?").run(ip);
  res.json({ token: buatToken() });
}));

// Token tidak disimpan di server, jadi logout cukup menghapusnya di browser (dilakukan admin.js)
app.post("/api/admin/logout", wajibAdmin, (req, res) => res.json({ pesan: "Keluar" }));

// Semua skor (lengkap dengan tanggal), hanya untuk admin
app.get("/api/admin/skor", wajibAdmin, aman(async (req, res) => {
  const rows = db.prepare("SELECT id, nama, integritas, uang, waktu, tanggal FROM hasil ORDER BY tanggal DESC, id DESC").all();
  res.json(rows.map((x) => ({ ...x })));
}));

module.exports = app;
