import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // pyrigen.com/plan is the address we print for "Plan your project".
  // It forwards to the quote app, so the site never shows its raw host name.
  // Temporary (307) so the quote app can move later without a cached redirect.
  async redirects() {
    return [
      {
        source: "/plan",
        destination: "https://quote-app-75v3.onrender.com/plan",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
