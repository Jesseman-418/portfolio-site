/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/portfolio/index.html" }],
      afterFiles: [],
      fallback: [],
    };
  },
};
export default nextConfig;
