/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  // The shared preview uses this hostname; this only affects development assets.
  allowedDevOrigins: ["terminal.local"],
  experimental: { cpus: 2 },
  // The blog was removed: send old article links to the home page instead of a 404.
  async redirects() {
    return [
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog/:slug*", destination: "/", permanent: true },
      // Short link for the main service.
      { source: "/ai-consulting", destination: "/services/ai-consulting", permanent: false },
      // Our games are played on VIVERSE only, so every old on-site link goes there (temporary, easy to undo).
      // Hostinger serves files in /public before these rules, so public/games/*/index.html also forwards to VIVERSE.
      { source: "/play/unlimited-job", destination: "https://www.viverse.com/ZpydXHc", permanent: false },
      { source: "/games/unlimited-job/:path*", destination: "https://www.viverse.com/ZpydXHc", permanent: false },
      { source: "/play/saya-night-ward", destination: "https://www.viverse.com/To46K7Z", permanent: false },
      { source: "/games/saya-night-ward/:path*", destination: "https://www.viverse.com/To46K7Z", permanent: false },
    ];
  },
  async headers() {
    return [{ source: "/assets/:path*", headers: [
      { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
    ] }];
  },
};

export default nextConfig;
