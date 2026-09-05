import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // YouTube thumbnail'leri remote; haber görselleri artık yerelde (/public)
    // sariyerlife.com geriye dönük uyumluluk için tutuldu
    remotePatterns: [
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "sariyerlife.com" },
    ],
  },
};

export default nextConfig;
