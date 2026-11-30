import type { NextConfig } from "next";
const basePath = process.env.GITHUB_PAGES === "true" ? "/oleg-kondratov" : "";
const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: { unoptimized: true },
  trailingSlash: true,
  poweredByHeader: false
};
export default nextConfig;
