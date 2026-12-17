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
      // pyrigen.com/affiliate is the short, easy-to-type address for the affiliate
      // sign-up (Cleven, 17 Dec 2026 13:13 CT: "setup pyrigen.com affiliate").
      // It forwards to the RevThunder sign-up page. Temporary (307) so the
      // destination can change later without a cached redirect.
      {
        source: "/affiliate",
        destination: "https://revthunder.com/sell/affiliate",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
