import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The About page became the For CAs page.
    return [{ source: "/about", destination: "/for-cas", permanent: false }];
  },
};

export default nextConfig;
