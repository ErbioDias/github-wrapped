import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Recurso 8: Cache Components (habilita 'use cache', cacheLife, cacheTag e updateTag)
  cacheComponents: true,
  // Bônus: avatares otimizados com next/image
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
    ],
  },
};

export default nextConfig;
