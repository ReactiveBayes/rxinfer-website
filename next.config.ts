import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';
// Render sets this for the preview of a pull request, which has to load its own files
const isPreview = process.env.IS_PULL_REQUEST === 'true';

const nextConfig: NextConfig = {
  /* config options here */
  output: 'export',
  images: {
    unoptimized: true,
  },
  assetPrefix: isProd && !isPreview ? 'https://rxinfer.com' : '',
  basePath: '',
  trailingSlash: true,
};

export default nextConfig;
