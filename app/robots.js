// Atur halaman yang boleh dibaca Google: admin & login tidak ditampilkan di pencarian
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/login", "/backend"] },
  };
}
