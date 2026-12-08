import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Meeting with Cleven | Pyrigen",
  description: "Book a 30-minute Teams meeting with Cleven Wright, Founder and CEO of Pyrigen.",
  robots: { index: false, follow: false },
};

export default function MeetLayout({ children }: { children: React.ReactNode }) {
  return children;
}
