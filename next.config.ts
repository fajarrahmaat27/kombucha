import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow access from local network devices (HP/tablet di jaringan yang sama)
  allowedDevOrigins: [
    "192.168.100.236",
    "192.168.100.*", // wildcard seluruh subnet lokal
  ],
  images: {
    // Optimasi gambar — tanpa domain eksternal yang perlu diwhitelist
    unoptimized: false,
  },
};

export default nextConfig;
