/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // AVIF first (~20-30% smaller than WebP for photos), WebP fallback.
    formats: ['image/avif', 'image/webp'],
    qualities: [90],
    // Source files keep stable names, so optimized variants can cache long.
    minimumCacheTTL: 604800,
    // Drive stills shared as lh3.googleusercontent.com/d/<id> thumbnails must
    // be allowed or next/image throws "Invalid src prop". The lh3.google.com
    // /u/0/d/... form needs a signed-in session (optimizer gets a login page),
    // so localize those files instead of hotlinking them (see ghareeb-el-dar-13).
    remotePatterns: [
      { protocol: 'https', hostname: '**.googleusercontent.com' },
    ],
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
      {
        // Stills, posters and the compiled scripts keep stable filenames, so a
        // short TTL with stale-while-revalidate is safer than immutable.
        source: '/media/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/assets/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=86400' },
        ],
      },
      {
        // Data-driven scripts keep stable names; keep the window short so copy
        // edits reach visitors on the next visit instead of a week later.
        source: '/assets/js/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=300, stale-while-revalidate=86400' },
        ],
      },
    ];
  },
};

export default nextConfig;
