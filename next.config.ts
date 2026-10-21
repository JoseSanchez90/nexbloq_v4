import type { NextConfig } from "next";

const retiredServicePaths = [
  "/servicios",
  "/servicios/landing-pages",
  "/servicios/sitios-corporativos",
  "/servicios/sistemas-web",
  "/servicios/redisenio-web",
  "/servicios/mantenimiento-web",
  "/servicios/rediseno-ux-ui",
] as const;

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  async redirects() {
    return [
      ...retiredServicePaths.map((source) => ({
        source,
        destination: "/#servicios",
        permanent: true,
      })),
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.nexbloq.com" }],
        destination: "https://nexbloq.com/:path*",
        permanent: true,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  allowedDevOrigins: ["192.168.1.57"],
};

export default nextConfig;
