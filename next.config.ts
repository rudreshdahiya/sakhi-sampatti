import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Lets a phone on the same Wi-Fi load the dev server's scripts (testing only).
  allowedDevOrigins: ["10.238.71.66", "*.local"],
};

export default nextConfig;
