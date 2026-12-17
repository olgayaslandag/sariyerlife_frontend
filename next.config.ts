import type { NextConfig } from "next";

// Backend görsel URL'leri göreli (`/storage/...`) döner; lib/backend.ts
// bunları bu adresle mutlaklaştırır. next/image için host ayrıştırılır.
const backendUrl = process.env.BACKEND_API_URL;

if (!backendUrl) {
  throw new Error("BACKEND_API_URL must be configured in frontend/.env");
}

const backendAddress = new URL(backendUrl);
const backendHost = backendAddress.hostname;
const backendPort = backendAddress.port;
const backendImageHost = {
  hostname: backendHost,
  ...(backendPort ? { port: backendPort } : {}),
};

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  poweredByHeader: false,
  // Geliştirme sunucusuna `linuxmint.local` gibi yerel host adlardan erişim
  // yapıldığında çıkan "cross origin request" uyarısını bastırmak için.
  allowedDevOrigins: ["localhost", "linuxmint.local"],
  env: {
    // Backend API adresini sunucu tarafındaki veri katmanına aktarır.
    BACKEND_API_URL: backendUrl,
  },
  images: {
    // YouTube thumbnail'leri + backend'in servis ettiği /storage görselleri.
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "http", ...backendImageHost },
      { protocol: "https", ...backendImageHost },
      // sariyerlife.com'dan legacy WP görselleri (içerik bloklarında hâlâ dış URL kalmış olabilir).
      { protocol: "https", hostname: "sariyerlife.com" },
      { protocol: "https", hostname: "www.sariyerlife.com" },
    ],
  },
};

export default nextConfig;
