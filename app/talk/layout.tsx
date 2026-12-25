import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Let's talk | Pyrigen AI Studio",
  description: "A free 15-minute first call with the team at Pyrigen AI Studio. Bring one process or idea. We tell you honestly whether AI is the right answer.",
};

export default function TalkLayout({ children }: { children: React.ReactNode }) {
  return children;
}
