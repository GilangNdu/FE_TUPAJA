import path from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },
  // izinkan dibuka lewat IP jaringan (misalnya dari HP)
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*", "100.*.*.*"],
  // sembunyikan tombol "N" Next.js saat npm run dev
  devIndicators: false,
  // proxy ke backend: browser memanggil /backend/..., server Next yang meneruskan ke BACKEND_URL
  // (menghindari CORS & halaman peringatan ngrok). Isi BACKEND_URL di .env.local / Vercel.
  // header keamanan dasar untuk semua halaman
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async rewrites() {
    const be = process.env.BACKEND_URL;
    if (!be) return [];
    return [{ source: "/backend/:path*", destination: `${be.replace(/\/$/, "")}/:path*` }];
  },
};

export default nextConfig;
