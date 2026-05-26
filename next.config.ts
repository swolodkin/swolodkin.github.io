import type { NextConfig } from "next";

// Set NEXT_PUBLIC_BASE_PATH to "/your-repo-name" when deploying to
// https://<user>.github.io/<your-repo-name>/. Leave unset for a root
// deployment (e.g. a user/organization site at <user>.github.io).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
