const backup = process.env.CLOUDFLARE_BACKUP === "true";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: backup ? "export" : "standalone",
  env: { NEXT_PUBLIC_STATIC_BACKUP: String(backup) },
  experimental: {
    // Avoid TimeoutError when optimizing slow remote images (e.g. NASA APOD)
    imgOptTimeoutInSeconds: 30,
  },
  images: {
    unoptimized: backup,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
    ],
  },
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
