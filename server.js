// Dipakai untuk menjalankan di komputer sendiri / server biasa (Railway, Render, Fly.io).
// Di Vercel, yang dipakai adalah api/index.js.
const app = require("./app");
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Buka http://localhost:${PORT}  |  Admin: http://localhost:${PORT}/admin`));
