import type { MetadataRoute } from "next";

// Search engines and AI readers are welcome. Pages we do not want listed say so on the page itself
// (noindex). Do not block them here: a blocked page cannot be read, so its noindex would never be seen.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://www.pyrigen.com/sitemap.xml",
  };
}
