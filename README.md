# Tiket Konser — Setup Tailwind CSS

## 1. Prasyarat
- Node.js LTS (≥18) — cek: `node -v`
- npm — cek: `npm -v`
- VS Code + extension "Tailwind CSS IntelliSense" & "Live Server"

## 2. Cara Install (dari nol)

```bash
# 1. Masuk ke folder project ini
cd tiket-konser

# 2. Install semua dependency yang ada di package.json
npm install

# 3. Jalankan Tailwind dalam mode watch (auto compile tiap ada perubahan)
npm run dev
```

Biarkan terminal `npm run dev` tetap jalan (jangan ditutup) selama kamu ngoding.
Ini akan otomatis generate file `dist/output.css` setiap kamu save file HTML.

## 3. Menjalankan halaman
Buka `index.html` dengan extension **Live Server** di VS Code (klik kanan → "Open with Live Server"),
atau langsung buka file-nya di browser.

Kalau kamu lihat background hitam pekat + tombol hijau teal + logo tampil, berarti setup **berhasil**.

## 4. Build untuk production (compress CSS)
```bash
npm run build
```
Ini akan minify `dist/output.css` (dipakai nanti kalau sudah mau deploy/final).

## 5. Struktur folder project
```
tiket-konser/
├── assets/
│   └── img/
│       └── logo.png
├── dist/
│   └── output.css        <- hasil compile Tailwind (jangan diedit manual)
├── pages/                 <- semua halaman lain nanti ditaruh sini
│   ├── konser-detail.html
│   ├── checkout.html
│   ├── pembayaran.html
│   ├── e-tiket.html
│   └── dashboard.html
├── src/
│   └── input.css          <- tempat nulis custom CSS & component classes
├── index.html              <- halaman utama (landing page)
├── tailwind.config.js      <- konfigurasi warna, font, dll
├── postcss.config.js
├── package.json
└── .gitignore
```

## 6. Kenapa strukturnya begini?
Struktur ini sengaja dibuat mirip dengan `resources/views` di Laravel:
- `pages/*.html` nanti tinggal di-rename jadi `.blade.php`
- class-class reusable di `src/input.css` (`.btn-primary`, `.card`, dll) tetap bisa dipakai sama persis di Blade
- `tailwind.config.js` nanti tinggal dipindah utuh ke project Laravel

## 7. Palet warna resmi
| Nama | Hex | Fungsi |
|---|---|---|
| `onyx` | `#0D0D0D` | Background utama |
| `pine` | `#2C4A47` | Surface / card / navbar |
| `teal` | `#3E8C7B` | Aksen utama (tombol, harga, highlight) |
| `periwinkle` | `#B4B9EF` | Aksen sekunder (badge, teks penting, hover) |

Semua sudah didaftarkan di `tailwind.config.js`, jadi tinggal pakai `bg-teal`, `text-periwinkle`, dll.
