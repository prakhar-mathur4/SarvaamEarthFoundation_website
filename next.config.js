/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      // Hidden pages (see DONATE_ENABLED / VOLUNTEER_ENABLED in src/content/site.ts).
      // Remove an entry when its page goes live.
      { source: "/donate", destination: "/", permanent: false },
      { source: "/get-involved/volunteer", destination: "/", permanent: false },
    ];
  },
};

module.exports = nextConfig;
