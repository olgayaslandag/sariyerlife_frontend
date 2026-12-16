import type { NextConfig } from "next";

// Backend görsel URL'leri göreli (`/storage/...`) döner; lib/backend.ts
// bunları bu adresle mutlaklaştırır. next/image için host ayrıştırılır.
const backendUrl = process.env.BACKEND_API_URL ?? "http://localhost:8009";
const backendHost = (() => {
  try {
    return new URL(backendUrl).hostname;
  } catch {
    return "localhost";
  }
})();

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  // Geliştirme sunucusuna `linuxmint.local` gibi yerel host adlardan erişim
  // yapıldığında çıkan "cross origin request" uyarısını bastırmak için.
  allowedDevOrigins: ["localhost", "linuxmint.local"],
  env: {
    // Backend yerelde 8009 portunda çalışır; .env'de aynı anahtarlar varsa .env öncelikli olur.
    BACKEND_API_URL: backendUrl,
  },
  images: {
    // YouTube thumbnail'leri + backend'in servis ettiği /storage görselleri.
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "http", hostname: backendHost },
      { protocol: "https", hostname: backendHost },
      // Yerelde backend 127.0.0.1 üzerinden de erişilebilir.
      { protocol: "http", hostname: "127.0.0.1" },
      { protocol: "https", hostname: "127.0.0.1" },
      { protocol: "http", hostname: "localhost", port: "8009" },
      // sariyerlife.com'dan legacy WP görselleri (içerik bloklarında hâlâ dış URL kalmış olabilir).
      { protocol: "https", hostname: "sariyerlife.com" },
      { protocol: "https", hostname: "www.sariyerlife.com" },
    ],
  },
};

export default nextConfig;
