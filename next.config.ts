import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Everything in this app is static: the shell is pre-rendered and each
  // experience is a self-contained HTML file served from /public.
  // `export` therefore produces a folder that any static host will serve.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
