import type { NextConfig } from "next";

// Without a Clerk key the build fails. This placeholder lets Code Lab deploy; sign-in
// and the pages behind it stay broken until the real keys are set.
const clerkPlaceholder = "pk_test_" + Buffer.from("missing.clerk.accounts.dev$").toString("base64");

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY || clerkPlaceholder,
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cejogmlghjrjkiddqdwv.supabase.co",
      },
      // Clerk profile pictures on the learner dashboard.
      { protocol: "https", hostname: "img.clerk.com" },
    ],
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.thedappled.com" }],
        destination: "https://thedappled.com/:path*",
        permanent: true,
      },
      // The single "Complexity & Big-O" lesson was split into DSA Foundations steps 1-4.
      {
        source: "/dsa/foundations/complexity",
        destination: "/dsa/foundations/algorithms",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      // The Code Lab page shows the game (static files in public/play) in a frame of its own site.
      {
        source: "/play/:path*",
        headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
      },
    ];
  },
};

export default nextConfig;
