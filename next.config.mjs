/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    domains: ["api.deltadev.ir", "delta.ir", "storage.deltadev.ir"],
  },
};

export default nextConfig;
