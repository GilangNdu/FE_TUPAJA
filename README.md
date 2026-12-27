# Warung Tupaja - Front End

Front end untuk aplikasi pemesanan Warung Tupaja (project Capstone). Pelanggan memesan lewat scan QR di meja, sedangkan admin mengelola pesanan, menu, stok, dan laporan dari HP.

Dibuat pakai Next.js 16 dan JavaScript.

## Link

- Website: https://tupaja.web.id
- Admin: https://tupaja.web.id/login
- API: https://api.tupaja.web.id (Swagger di `/api-docs`)

Website di-deploy di Vercel dari branch `fetch-api`, jadi setiap push langsung ter-update.

Halaman pelanggan baru menampilkan menu kalau dibuka dari QR meja. Kalau dibuka langsung, muncul pesan untuk scan QR dulu.

## Menjalankan di lokal

```bash
npm install
npm run dev
```

Buat file `.env.local` dengan isi seperti di bawah (data Firebase dari tim BE):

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

Setelah itu buka `http://localhost:3000/login` untuk admin, atau `http://localhost:3000/home?qrToken=...` untuk pelanggan.

## Halaman

Pelanggan:

| URL | Keterangan |
|---|---|
| `/splash` | Logo pembuka |
| `/home` | Menu, kategori, pencarian |
| `/cart` | Keranjang |
| `/checkout` | Data pesanan dan pilih bayar tunai/QRIS |
| `/pembayaran-qris` | Pembayaran QRIS |
| `/tracking` | Status pesanan dan nomor antrean |
| `/cancel-modal`, `/rincian-pembatalan` | Pembatalan pesanan |
| `/warung-tutup` | Tampilan saat warung tutup |

Admin:

| URL | Keterangan |
|---|---|
| `/login` | Login |
| `/admin` | Dashboard dan buka/tutup warung |
| `/admin/pesanan` | Kelola pesanan, validasi tunai, refund, cetak struk |
| `/admin/menu` | Kelola kategori dan menu |
| `/admin/stok` | Kelola stok |
| `/admin/laporan` | Laporan penjualan |
| `/admin/profile` | Akun, printer, dan logout |

## Fitur

- Pesan lewat QR meja, bayar tunai atau QRIS
- Status buka/tutup warung langsung terbaca di HP pelanggan
- Cetak struk ke printer thermal Bluetooth (RPP02N), bisa otomatis setelah pembayaran
- Notifikasi pesanan baru lewat Firebase (masih menunggu endpoint dari BE)
- Admin bisa dipasang di layar utama HP seperti aplikasi
- Halaman admin dan login tidak muncul di pencarian Google

## Struktur folder

```
app/          halaman pelanggan, admin, login
components/   komponen tampilan
services/     request ke backend
lib/          printer, firebase, format, state
hooks/        custom hook
public/       gambar dan service worker notifikasi
```

Semua request ke backend lewat `services/api.js`. Browser memanggil `/backend/...`, lalu Next.js meneruskannya ke `BACKEND_URL` supaya tidak kena CORS.

