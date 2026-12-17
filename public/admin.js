const $ = (id) => document.getElementById(id);
const KEY = "adminToken";            // token disimpan di sessionStorage (hilang saat tab ditutup)
let rows = [];

const rupiah = (n) => `Rp${n.toLocaleString("id-ID")}`;
// SQLite menyimpan waktu UTC tanpa zona, jadi tambahkan "Z" agar tampil sesuai jam lokal
const tgl = (s) => new Date(s.replace(" ", "T") + "Z").toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });

function tampil(login) {
  $("login-view").classList.toggle("hidden", !login);
  $("panel-view").classList.toggle("hidden", login);
}

function keLogin(pesan = "") {
  sessionStorage.removeItem(KEY);
  rows = [];
  tampil(true);
  $("login-status").textContent = pesan;
  $("password").value = "";
  $("password").focus();
}

/* LOGIN */
$("login-form").onsubmit = async (e) => {
  e.preventDefault();
  const tombol = e.target.querySelector("button");
  tombol.disabled = true;
  $("login-status").textContent = "";
  try {
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password: $("password").value })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.pesan || "Gagal masuk.");
    sessionStorage.setItem(KEY, data.token);
    $("password").value = "";
    await muat();
  } catch (err) {
    $("login-status").textContent = err.message === "Failed to fetch" ? "Server tidak bisa dihubungi." : err.message;
  } finally {
    tombol.disabled = false;
  }
};

/* AMBIL DATA */
async function muat() {
  const token = sessionStorage.getItem(KEY);
  if (!token) return keLogin();
  try {
    const res = await fetch("/api/admin/skor", { headers: { Authorization: `Bearer ${token}` } });
    if (res.status === 401) return keLogin("Sesi berakhir. Silakan login lagi.");
    if (!res.ok) throw new Error();
    rows = await res.json();
    tampil(false);
    $("panel-status").textContent = "";
    gambar();
  } catch {
    tampil(false);
    $("panel-status").textContent = "Gagal memuat skor. Pastikan server berjalan.";
  }
}

/* TAMPILKAN */
function gambar() {
  const cari = $("search").value.trim().toLowerCase();
  const urut = $("sort").value;
  const data = rows.filter((r) => r.nama.toLowerCase().includes(cari));

  if (urut === "skor") data.sort((a, b) => b.integritas - a.integritas || b.uang - a.uang || b.waktu - a.waktu);
  else if (urut === "nama") data.sort((a, b) => a.nama.localeCompare(b.nama, "id"));
  // "terbaru": urutan dari server sudah terbaru dulu

  const rata = rows.length ? Math.round(rows.reduce((s, r) => s + r.integritas, 0) / rows.length) : 0;
  const tertinggi = rows.length ? Math.max(...rows.map((r) => r.integritas)) : 0;
  $("summary").innerHTML = `
    <div><small>Total skor masuk</small><strong>${rows.length}</strong></div>
    <div><small>Rata-rata integritas</small><strong>${rata} poin</strong></div>
    <div><small>Integritas tertinggi</small><strong>${tertinggi} poin</strong></div>`;

  if (!data.length) {
    const td = document.createElement("td");
    td.colSpan = 6;
    td.className = "empty";
    td.textContent = rows.length ? "Tidak ada nama yang cocok." : "Belum ada skor yang tersimpan.";
    const tr = document.createElement("tr");
    tr.append(td);
    $("rows").replaceChildren(tr);
    return;
  }

  $("rows").replaceChildren(...data.map((r, i) => {
    const tr = document.createElement("tr");
    // textContent: nama pemain tidak pernah dibaca sebagai HTML (anti-XSS)
    [i + 1, r.nama, `${r.integritas} poin`, rupiah(r.uang), `${r.waktu} detik`, tgl(r.tanggal)].forEach((teks, k) => {
      const td = document.createElement("td");
      td.textContent = teks;
      if (k === 1) td.className = "nama";
      tr.append(td);
    });
    return tr;
  }));
}

$("search").oninput = gambar;
$("sort").onchange = gambar;
$("btn-refresh").onclick = muat;

/* CSV */
$("btn-csv").onclick = () => {
  // awalan ' mencegah rumus Excel berbahaya jika nama diawali = + - @
  const aman = (v) => `"${String(/^[=+\-@]/.test(v) ? "'" + v : v).replace(/"/g, '""')}"`;
  const baris = [["Nama", "Integritas", "Uang", "Waktu", "Tanggal"].join(",")]
    .concat(rows.map((r) => [aman(r.nama), r.integritas, r.uang, r.waktu, aman(r.tanggal)].join(",")));
  const url = URL.createObjectURL(new Blob(["\ufeff" + baris.join("\n")], { type: "text/csv;charset=utf-8" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "skor-pemain.csv" });
  a.click();
  URL.revokeObjectURL(url);
};

/* LOGOUT */
$("btn-logout").onclick = async () => {
  try {
    await fetch("/api/admin/logout", { method: "POST", headers: { Authorization: `Bearer ${sessionStorage.getItem(KEY)}` } });
  } catch {}
  keLogin("Anda sudah keluar.");
};

/* Saat halaman dibuka: jika masih ada token, langsung coba tampilkan data */
sessionStorage.getItem(KEY) ? muat() : tampil(true);
