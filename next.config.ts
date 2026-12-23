import type { NextConfig } from "next";

// shortcut: 'unsafe-inline' scripts because Next's bootstrap and next-themes
// inject inline scripts; a nonce-based CSP would force dynamic rendering of
// every page. Upgrade if the app ever renders user-supplied HTML.
const CONTENT_SECURITY_POLICY = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://va.vercel-scripts.com${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self' https://va.vercel-scripts.com",
  "worker-src 'self'",
  "manifest-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const SECURITY_HEADERS = [
  { key: "Content-Security-Policy", value: CONTENT_SECURITY_POLICY },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Private LAN addresses too, so the dev server can be tried from a phone.
  allowedDevOrigins: ["127.0.0.1", "192.168.*.*", "10.*.*.*"],
  devIndicators: false,
  // The share images read these from disk (the image renderer blocks fetching
  // them from the site's own origin), so ship them with their functions.
  outputFileTracingIncludes: {
    "/api/og": ["./public/landing-bus.png", "./src/assets/fonts/Anton-Regular.ttf"],
    "/api/og/semana": ["./public/icon.svg"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: SECURITY_HEADERS,
      },
      {
        source: "/sw.js",
        headers: [
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
        ],
      },
      {
        source: "/:asset(icon.svg|landing-bus.svg|favicon-48x48.png|icon-192x192.png|icon-512x512.png|apple-touch-icon.png)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=86400, stale-while-revalidate=604800",
          },
        ],
      },
      {
        source: "/manifest.webmanifest",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
