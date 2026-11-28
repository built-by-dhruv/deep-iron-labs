import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/deep-iron-labs",
  images: {
    unoptimized: true,
  },
  /* trailingSlash true is friendlier for GitHub Pages */
  trailingSlash: true,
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
