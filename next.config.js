/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static export for Vercel and other static hosts
  output: 'export',
  // Enable MD/MDX page extensions now; wire up @next/mdx later when needed
  pageExtensions: ['ts', 'tsx', 'md', 'mdx'],
  experimental: {
    typedRoutes: true,
    // mdxRs: true, // Placeholder for future MDX integration via @next/mdx
  },
  i18n: {
    locales: ['en'],
    defaultLocale: 'en',
  },
};

module.exports = nextConfig;
