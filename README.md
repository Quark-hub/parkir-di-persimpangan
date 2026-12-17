# Parkir di Persimpangan

Game edukasi dilema etika & hukum (pungli dan parkir liar) di Kota Medan.
Frontend HTML/CSS/JS, backend Express, database SQLite (node:sqlite), dengan halaman admin berpassword untuk melihat skor.

## Menjalankan di komputer sendiri

Butuh **Node.js 22.13 atau lebih baru**.

```bash
npm install
cp .env.example .env     # lalu isi ADMIN_PASSWORD di file .env
npm start
```

- Game: http://localhost:3000
- Admin (lihat semua skor): http://localhost:3000/admin

Skor disimpan di file lokal `skor.db` (lokasi bisa diubah lewat `DB_PATH`).
Jika `ADMIN_PASSWORD` tidak diisi, password bawaannya `admin123` (hanya saat lokal). Selalu ganti sebelum dipublikasikan.

## Deploy ke Vercel

Vercel tidak punya penyimpanan file permanen. Di Vercel, `skor.db` ditulis ke `/tmp` sehingga **skor bisa hilang**
sewaktu fungsi di-restart atau di-deploy ulang. Untuk skor permanen, pakai server biasa dengan volume (lihat bagian bawah).

1. Push proyek ini ke GitHub, lalu **Import** di Vercel.
2. Di Vercel: **Settings → Environment Variables**, isi `ADMIN_PASSWORD` dengan password admin kamu.
3. **Deploy**, lalu buka `https://domain-kamu.vercel.app/admin` dan login.

Catatan: login admin memakai token bertanda tangan yang berlaku 2 jam, jadi tidak bergantung pada memori server.
Logout menghapus token di browser. Mengganti `ADMIN_PASSWORD` (atau `SESSION_SECRET`) membuat semua token lama tidak berlaku.

## Struktur

```
app.js           aplikasi Express: API skor + login admin
server.js        menjalankan app.js di komputer / server biasa
api/index.js     pintu masuk fungsi serverless Vercel
vercel.json      arahkan /api/* ke fungsi
public/          frontend (index.html, script.js, data.js, style.css, admin.*)
```

## API

| Method | Alamat | Akses |
|---|---|---|
| GET | `/api/skor` | Publik, 10 skor terbaik |
| POST | `/api/skor` | Publik, simpan skor |
| POST | `/api/admin/login` | Login admin, mengembalikan token |
| GET | `/api/admin/skor` | Admin, semua skor |
| POST | `/api/admin/logout` | Admin |

## Deploy ke server biasa (Railway, Render, Fly.io)

Pasang penyimpanan permanen (volume) lalu arahkan `DB_PATH` ke sana, misalnya `DB_PATH=/data/skor.db`.
