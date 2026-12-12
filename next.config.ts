import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: process.cwd() },
  cacheComponents: true,
  partialPrefetching: true,
  // Serve the pre-compressed WebP files in /public/img as-is: no Vercel Image Optimization quota is used.
  // Responsive sizes come from the 800w / 1600w variants via srcset (see src/components/Img.tsx).
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
