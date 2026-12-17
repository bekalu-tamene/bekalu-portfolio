import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // React Strict Mode double-invokes render logic in development to surface
  // unsafe patterns (side effects, non-pure components) early.
  // The production build is unaffected.
  reactStrictMode: true,
};

export default nextConfig;
