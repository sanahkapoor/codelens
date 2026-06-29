import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  transpilePackages: ["@repowise-dev/ui", "@repowise-dev/types"],
  experimental: {
    optimizePackageImports: ["lucide-react", "recharts"],
  },
  // The workspace packages are ESM with explicit ".js" specifiers pointing at
  // ".ts" sources. Webpack needs this alias to resolve them at build time.
  webpack(config) {
    config.resolve.extensionAlias = {
      ...config.resolve.extensionAlias,
      ".js": [".ts", ".tsx", ".js", ".jsx"],
      ".jsx": [".tsx", ".jsx"],
    };
    return config;
  },
  images: {
    unoptimized: true,
    dangerouslyAllowSVG: true,
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  async rewrites() {
    // REPOWISE_API_URL is the canonical backend address used by both:
    //   - This rewrite rule (for browser-side requests via Next.js proxy)
    //   - client.ts server-side fetch calls in Server Components
    // CODELENS_API_URL is an alias accepted for developer convenience.
    const apiUrl =
      process.env.REPOWISE_API_URL ||
      process.env.CODELENS_API_URL ||
      "http://localhost:7337";

    return [
      // All /api/* requests from the browser are proxied to the backend.
      // This avoids CORS issues and keeps the API key server-side.
      {
        source: "/api/:path*",
        destination: `${apiUrl}/api/:path*`,
      },
      {
        source: "/health",
        destination: `${apiUrl}/health`,
      },
      {
        source: "/metrics",
        destination: `${apiUrl}/metrics`,
      },
    ];
  },
};

export default nextConfig;
