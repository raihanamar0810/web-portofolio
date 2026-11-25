# Catatan Pribadi — Portfolio Website

**Pemilik:** Muhammad Raihan Amar Ma'ruf
**Live URL:** https://amartowork.netlify.app/
**Dibuat:** 2026, sebagai project belajar HTML, CSS, JavaScript

---

## 1. Ringkasan Project

Website portfolio pribadi berisi profil, skill, project (Delta Store), dan cara menghubungi. Dibangun dari nol pakai HTML, CSS, dan JavaScript murni (tanpa framework), dengan tema visual terinspirasi code editor (dark mode, font monospace, aksen warna oranye/teal).

## 2. Tech Stack

| Bagian | Teknologi |
|---|---|
| Struktur | HTML5 |
| Styling | CSS3 (Flexbox, Grid, CSS Variables, Animasi) |
| Interaktivitas | JavaScript (vanilla, tanpa library) |
| Font | Google Fonts — JetBrains Mono & Inter |
| Form kontak | Formspree (layanan pihak ketiga, gratis) |
| Hosting | Netlify |

## 3. Struktur File

```
portfolio/
├── index.html                    → seluruh konten & struktur halaman
├── style.css                     → semua styling & animasi
├── script.js                     → semua logika interaktif
├── favicon.svg                   → icon tab browser
├── foto profil.jpeg              → foto section About
└── delta-store-screenshot.png    → screenshot project Delta Store
```

**Penting:** kelima file ini harus selalu ada dalam satu folder yang sama. Kalau ada yang hilang/pindah folder, sebagian tampilan bisa rusak (misal foto/gambar hilang).

## 4. Daftar Fitur (Ringkas)

- 5 section: Hero, About, Skills, Projects, Contact
- Dark/Light mode toggle (tersimpan otomatis)
- Typing effect di Hero
- Navbar sticky + active link highlight + underline animasi
- Scroll reveal animation (fade-in saat discroll)
- Smooth scroll antar section
- Animasi masuk di Hero saat halaman dibuka
- Tilt effect + glow cursor di card Skills & Projects
- Formulir kontak fungsional (kirim ke email lewat Formspree)
- SEO meta tags + Open Graph + favicon
- Responsive (menyesuaikan tampilan HP)

*(Detail lengkap + cara coba tiap fitur ada di file terpisah: `dokumentasi-fitur-portfolio.md`)*

## 5. Cara Menjalankan di Lokal (Komputer Sendiri)

1. Buka folder project di VS Code
2. Install extension **Live Server** (kalau belum ada)
3. Klik kanan `index.html` → **Open with Live Server**
4. Otomatis terbuka di `127.0.0.1:5500`

## 6. Cara Update Website yang Sudah Live

1. Edit file di lokal (VS Code) seperti biasa
2. Cek dulu hasilnya di Live Server (`127.0.0.1:5500`) — pastikan tidak ada yang rusak
3. Buka **https://app.netlify.com/drop**
4. Drag & drop folder `portfolio` (isi lengkap) ke situ
5. Tunggu proses upload selesai — link `amartowork.netlify.app` otomatis ter-update dengan versi terbaru (link-nya tidak berubah)

## 7. Info & Kredensial Penting

- **Formspree endpoint:** `https://formspree.io/f/mnpaovaw` (ada di `script.js`, jangan dihapus/diubah kecuali ganti akun Formspree)
- **Repo GitHub Delta Store:** https://github.com/raihanamar0810/Delta-Store
- **Kontak yang ditampilkan di website:** WhatsApp, Email, 2 akun Instagram (@raihanamarr, @htmlanyuk), GitHub (@raihanamar0810)

## 8. Hal yang Belum Dikerjakan / Ide Pengembangan

- [ ] Section Sertifikat & Achievement (nunggu sampai punya sertifikat)
- [ ] Ganti nama file `foto profil.jpeg` (hilangkan spasi) untuk best practice
- [ ] Tambah project kedua di section Projects (masih ada slot placeholder)
- [ ] Pertimbangkan pindah ke GitHub + auto-deploy (biar tidak perlu drag & drop manual tiap update)
- [ ] Custom domain (opsional, misal raihanamar.dev) kalau suatu saat mau upgrade dari subdomain netlify.app

## 9. Roadmap Belajar Selanjutnya

Portfolio ini adalah project #1 dari roadmap 12 minggu belajar web development. Cek file `roadmap-belajar-html-project.md` untuk project berikutnya (Resume Website, Landing Page, To-Do List, dst).

---

*Dibuat sambil belajar coding bareng Claude. 🎉*