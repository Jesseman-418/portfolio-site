/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/portfolio/index.html" },
        { source: "/icon.png", destination: "/portfolio/media/crest-favicon.png" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};
export default nextConfig;
