import type { NextConfig } from "next";

const repositoryName = "ash-arms2-official-site";
const isGitHubPages = process.env.GITHUB_ACTIONS === "true";
const assetBasePath = isGitHubPages ? `/${repositoryName}` : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_BASE_PATH: assetBasePath,
  },
};

export default nextConfig;
