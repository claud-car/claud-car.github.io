import type { NextConfig } from 'next';

import { BASE_PATH, GOATCOUNTER_CODE, SITE_URL } from './site.config.mjs';

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes plain HTML/CSS/JS to `out/`.
  output: 'export',
  basePath: BASE_PATH,
  // `/en/` -> `/en/index.html`, which every static host serves without rewrites.
  trailingSlash: true,
  images: { unoptimized: true },
  env: {
    NEXT_PUBLIC_SITE_URL: SITE_URL,
    NEXT_PUBLIC_BASE_PATH: BASE_PATH,
    NEXT_PUBLIC_GOATCOUNTER_CODE: GOATCOUNTER_CODE,
  },
  // One bilingual 404 page for unmatched URLs (the app has two root layouts).
  experimental: { globalNotFound: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
