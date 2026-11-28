import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Lets a phone on the same Wi-Fi load the dev server's scripts (testing only).
  // The dev badge sits over the bottom bar's first button on phones; hide it.
  devIndicators: false,
  allowedDevOrigins: ["10.238.71.66", "*.local"],
};

export default nextConfig;
