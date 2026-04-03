/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  // Transpile Three.js & R3F for better SSR compatibility
  transpilePackages: ["three"],
};

export default nextConfig;
