"use client";
import { use, useEffect, useState } from "react";
import PublicVideoShell, { Notice } from "@/components/PublicVideoShell";
import { ask, safeUrl } from "@/lib/publicVideo";

type Piece = { id: string; title: string; business_name: string; kind: string; text: string; caption: string; media_url: string; thumbnail_url: string };

export default function WatchPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [piece, setPiece] = useState<Piece | null>(null);
  const [problem, setProblem] = useState("");

  useEffect(() => {
    let alive = true;
    const t = new URLSearchParams(window.location.search).get("t") || "";
    ask<Piece>("watchPiece", { id, t }).then(({ data, error }) => {
      if (!alive) return;
      if (data?.id) setPiece(data); else setProblem(error || "This video is not ready to watch.");
    });
    return () => { alive = false; };
  }, [id]);

  const media = safeUrl(piece?.media_url);
  const isVideo = piece?.kind === "short" || piece?.kind === "video";
  return (
    <PublicVideoShell>
      {!piece && <Notice>{problem || "Opening the video..."}</Notice>}
      {piece && (
        <>
          <h1 className="mt-5 text-2xl font-semibold leading-snug tracking-tight">{piece.title}</h1>
          {piece.business_name && <p className="mt-1 text-sm text-black/60">From {piece.business_name}</p>}
          {isVideo && media && <video src={media} poster={safeUrl(piece.thumbnail_url) || undefined} controls playsInline preload="metadata" className="mt-4 max-h-[75vh] w-full rounded-2xl bg-black object-contain" />}
          {!isVideo && media && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={media} alt={piece.title} className="mt-4 w-full rounded-2xl" />
          )}
          {(piece.caption || piece.text) && <p className="mt-4 whitespace-pre-wrap break-words text-base leading-relaxed text-black/75">{piece.caption || piece.text}</p>}
        </>
      )}
    </PublicVideoShell>
  );
}
