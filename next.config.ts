import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "192.168.26.3",
    "192.168.26.3:3000",
    "localhost",
    "127.0.0.1",
  ],
};

export default nextConfig;
