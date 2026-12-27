import type { MetadataRoute } from "next";

// The pages we want search engines to find. Cleven said yes 27 Dec 2026 (SyncDocs ask b339e39bda29d775c6156917).
// Left out on purpose:
//   /meet: its own layout asks search engines not to list it (founder meetings).
//   /plan and /affiliate: they forward to other sites.
//   /feedback and /watch: private links, never listed here or named in robots.txt.
// A new public page goes in this list by hand, so a private one never lands here by accident.
const SITE = "https://www.pyrigen.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/ai-studio", "/talk", "/privacy", "/terms"].map((path) => ({ url: `${SITE}${path}` }));
}
