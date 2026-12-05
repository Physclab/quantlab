/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          destination: "/web/quantlab.html",
        },
      ],
    };
  },
};

export default nextConfig;
