import type { Metadata } from "next";

// The address holds a secret: keep it out of search, and never tell another site where a visitor came from.
export const metadata: Metadata = {
  title: "Tell us what you think | Pyrigen",
  description: "A video from Pyrigen.",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
