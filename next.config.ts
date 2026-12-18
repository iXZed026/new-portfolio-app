import type { NextConfig } from "next";

const extraImageHosts = (process.env.NEXT_PUBLIC_IMAGE_HOSTS ?? "")
  .split(",")
  .map((host) => host.trim())
  .filter(Boolean);

const siteHost = (() => {
  try {
    return new URL(
      process.env.NEXT_PUBLIC_SITE_URL ?? "https://danyal-lotfi-dev-portfolio.vercel.app",
    ).hostname;
  } catch {
    return "danyal-lotfi-dev-portfolio.vercel.app";
  }
})();

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  experimental: {
    // Lets app/global-not-found.tsx render a full 404 page for URLs outside /en and /fa.
    globalNotFound: true,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [siteHost, ...extraImageHosts].map((hostname) => ({
      protocol: "https" as const,
      hostname,
    })),
  },
  async redirects() {
    // Deterministic, crawler-safe: no Accept-Language sniffing. The bare origin always goes to /en,
    // and both /en and /fa stay directly reachable and indexable.
    return [{ source: "/", destination: "/en", permanent: true }];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
