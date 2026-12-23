# Warung Tupaja — Front End

Aplikasi pemesanan makanan untuk **Warung Tupaja**. Ada dua bagian:

- **Pelanggan**: scan QR di meja, pilih menu, bayar dengan **QRIS** atau **tunai**, lalu pantau status pesanan.
- **Admin**: kelola pesanan, menu, kategori, stok, laporan, buka/tutup warung, dan cetak struk lewat printer Bluetooth.

Dibuat dengan **Next.js 16 (App Router) + JavaScript**. Halaman pelanggan memakai **CSS Modules**, halaman admin memakai **Tailwind CSS**. Semua tampilan dirancang untuk HP.

## Alamat online

| Bagian | Alamat |
|---|---|
| Pelanggan | https://tupaja.web.id (dibuka lewat **scan QR meja**) |
| Admin | https://tupaja.web.id/login |
| Backend (API) | https://api.tupaja.web.id |
| Dokumentasi API (Swagger) | https://api.tupaja.web.id/api-docs |

Front end di-deploy di **Vercel** dari branch `fetch-api`. Setiap `git push` otomatis memperbarui website.

> Pelanggan **harus scan QR meja** untuk bisa melihat menu dan memesan. Kalau `tupaja.web.id` dibuka langsung tanpa QR, muncul pesan "Silakan scan QR code yang ada di meja".

## Cara menjalankan di laptop

1. Install dependensi:
   ```bash
   npm install
   ```
2. Buat file `.env.local` di folder ini. Minta nilainya ke tim BE, dan **jangan di-commit ke GitHub**:
   ```
   BACKEND_URL=https://api.tupaja.web.id/api
   NEXT_PUBLIC_API_BASE_URL=/backend/api

   NEXT_PUBLIC_FIREBASE_API_KEY=
   NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
   NEXT_PUBLIC_FIREBASE_PROJECT_ID=
   NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
   NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
   NEXT_PUBLIC_FIREBASE_APP_ID=
   NEXT_PUBLIC_FIREBASE_VAPID_KEY=
   ```
3. Jalankan:
   ```bash
   npm run dev
   ```
4. Buka:
   - Admin: http://localhost:3000/login
   - Pelanggan: http://localhost:3000/home?qrToken=KODE_QR_MEJA

Di laptop, tekan `F12`, lalu `Ctrl + Shift + M` supaya tampil seperti di HP.

Variabel yang sama juga diisi di **Vercel → Settings → Environment Variables**.

## Halaman

### Pelanggan
| URL | Halaman |
|---|---|
| `/` | Diarahkan ke splash, lalu ke menu |
| `/splash` | Logo pembuka |
| `/home?qrToken=...` | Menu populer, kategori, cari menu, tambah ke keranjang |
| `/menu` | Sama dengan `/home` (QR lama tetap bisa dipakai) |
| `/cart` | Keranjang dan catatan pesanan |
| `/checkout` | Nama pemesan, tipe pesanan, metode bayar (Tunai / QRIS) |
| `/pembayaran-qris` | Kode QRIS. Status pembayaran dicek otomatis |
| `/tracking` | Status dan nomor antrean pesanan |
| `/cancel-modal`, `/rincian-pembatalan` | Batalkan pesanan dan rincian pengembalian dana |
| `/warung-tutup` | Tampilan saat warung tutup |

### Admin
| URL | Halaman |
|---|---|
| `/login` | Login admin |
| `/admin` | Dashboard: grafik penjualan, menu terlaris, pesanan terbaru, buka/tutup warung |
| `/admin/pesanan` | Kelola pesanan: validasi tunai, ubah status, batal, refund, cetak struk |
| `/admin/menu` | Kelola kategori dan menu (tambah, edit, hapus, aktif/nonaktif) |
| `/admin/stok` | Kelola stok per menu |
| `/admin/laporan` | Laporan penjualan dan cetak PDF |
| `/admin/profile` | Ubah username/password, cetak struk otomatis, sambungkan printer, logout |

## Fitur utama

- **Sesi meja lewat QR.** QR berisi `qrToken`. FE membuat sesi pelanggan (`POST /sessions`) dan memakai token sesi itu untuk semua request pelanggan berikutnya.
- **Buka/tutup warung.** Admin menekan Tutup/Buka Warung di dashboard. Status disimpan di BE, jadi pelanggan di HP mana pun langsung melihat pop-up "Warung Tutup".
- **Pembayaran.** QRIS (status dicek otomatis) atau tunai (divalidasi admin).
- **Pantau pesanan masuk.** Halaman admin mengecek pesanan baru secara berkala dan menampilkan pemberitahuan.
- **Cetak struk Bluetooth.** Mendukung printer thermal 58 mm (contoh: RPP02N) lewat Web Bluetooth di Chrome. Struk bisa dicetak otomatis saat pembayaran QRIS masuk dan setelah validasi tunai.
- **Notifikasi push.** Memakai Firebase Cloud Messaging, sehingga notifikasi tetap muncul walaupun web ditutup atau HP terkunci. Fitur ini butuh endpoint notifikasi di BE.
- **Bisa dipasang di HP (PWA).** Admin bisa memakai menu "Tambahkan ke Layar Utama". Di iPhone, notifikasi hanya jalan kalau dibuka dari ikon ini.
- **Tampilan penuh di HP.** Di HP, halaman pelanggan memenuhi layar. Di laptop, halaman tampil dalam bingkai HP.
- **Pencarian Google.** Website terdaftar di Google Search Console. Halaman `/admin`, `/login`, dan `/backend` tidak ditampilkan di Google (`app/robots.js`).
- **Keamanan dasar.** Header keamanan di `next.config.mjs`, token tidak dicetak di Console, dan file `.env*` tidak masuk GitHub.

## Struktur folder

```
app/
├── (user)/          → halaman pelanggan (tiap halaman punya file .module.css)
├── admin/           → halaman admin (Tailwind)
├── login/           → login admin
├── splash/, warung-tutup/
├── layout.js        → layout utama, metadata, verifikasi Google
├── manifest.js      → pengaturan PWA (Tambahkan ke Layar Utama)
├── robots.js        → aturan halaman yang boleh dibaca Google
└── globals.css      → warna, font, animasi, aturan cetak laporan
components/
├── home/            → komponen menu pelanggan
├── layout/          → bingkai HP, bottom nav, pantau pesanan, notifikasi, printer
├── modals/          → pop-up admin (menu, pesanan)
├── ui/              → tombol, input, gambar, upload, dll.
├── SalesChart.js    → grafik dashboard
├── LaporanPrint.js  → tampilan cetak laporan A4
└── StrukThermal.js  → tampilan struk
services/
├── api.js           → satu pintu semua request ke BE (token admin & sesi pelanggan)
├── adminService.js  → endpoint admin
└── customerService.js → endpoint pelanggan (sesi, menu, status, pesanan)
lib/                 → printer Bluetooth, cetak otomatis, Firebase, format rupiah, state
hooks/               → hook data admin, kategori, dan komponen khusus browser
public/
├── firebase-messaging-sw.js → service worker untuk notifikasi
└── images/          → logo, ikon, foto cadangan
```

## Hubungan dengan backend

- Browser memanggil `/backend/...`, lalu Next.js meneruskannya ke `BACKEND_URL` (lihat `rewrites` di `next.config.mjs`). Dengan cara ini tidak ada masalah CORS.
- Request admin memakai header `Authorization: Bearer <token>`. Request pelanggan memakai header `x-customer-session`.
- Semua data (menu, stok, pesanan, status warung) diambil dari BE. FE tidak terhubung langsung ke database.
- Harga dan total pesanan selalu dihitung ulang oleh BE saat checkout.
- Daftar lengkap endpoint ada di Swagger BE.

## Perintah

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Menjalankan mode development |
| `npm run lint` | Mengecek penulisan kode |
| `npm run build` | Mengecek apakah siap di-deploy |
| `npm start` | Menjalankan hasil build |

## Catatan

- Jangan menghapus `public/googleac7532b67079a998.html`, karena file ini dipakai untuk verifikasi Google Search Console.
- Halaman `/admin/meja` (Kelola Meja) disembunyikan dari menu karena endpoint `/admin/tables` belum tersedia di BE.
- Username dan password admin tidak ditulis di sini. Tanyakan ke tim.
