/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  // The marketing homepage is a hand-built static page (public/home.html) with its own
  // stylesheets and scripts in public/assets. The app routes stay in React.
  async rewrites() {
    return {
      beforeFiles: [{ source: "/", destination: "/home.html" }],
    };
  },
};

export default nextConfig;
