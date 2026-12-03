import type { NextConfig } from "next";

// Set by the GitHub Pages workflow to "/<repository-name>". Empty locally.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static export: the frontend is hosted on GitHub Pages. The API lives in
  // backend/ and is deployed separately on Render.
  output: "export",
  basePath,
  images: { unoptimized: true },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
