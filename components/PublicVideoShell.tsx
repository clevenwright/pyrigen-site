import Link from "next/link";
import { PyrigenMark } from "@/components/PyrigenLogo";

export default function PublicVideoShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[var(--bg-muted)] px-4 pb-12 pt-5 text-[var(--foreground)]">
      <div className="mx-auto max-w-lg">
        <Link href="/" className="inline-flex items-center gap-2 text-base font-semibold tracking-tight"><PyrigenMark className="h-6 w-auto" /> Pyrigen</Link>
        {children}
      </div>
    </main>
  );
}

export function Notice({ children }: { children: React.ReactNode }) {
  return <div role="status" className="mt-10 rounded-2xl bg-white p-10 text-center text-base shadow-sm">{children}</div>;
}
