"use client";
import { use, useEffect, useRef, useState } from "react";
import PublicVideoShell, { Notice } from "@/components/PublicVideoShell";
import { ask, clock, safeUrl } from "@/lib/publicVideo";

type Room = { closed?: boolean; message?: string; title: string; business_name: string; question: string; scale: { level: number; name: string }[]; video_url: string; comment_limit: number };
type Sent = { ok?: boolean; closed?: boolean; message?: string };

// A random id kept in the visitor's own browser, so changing their number does not count them twice.
function viewerId() {
  const make = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
  try {
    const old = localStorage.getItem("tc360_viewer");
    if (old) return old;
    const id = make();
    localStorage.setItem("tc360_viewer", id);
    return id;
  } catch {
    return make(); // private windows may block storage; the page still works
  }
}

export default function FeedbackPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = use(params);
  const [room, setRoom] = useState<Room | null>(null);
  const [notice, setNotice] = useState("");
  const [level, setLevel] = useState<number | null>(null);
  const [comment, setComment] = useState("");
  const [name, setName] = useState("");
  const [stung, setStung] = useState(false);
  const [website, setWebsite] = useState("");
  const [at, setAt] = useState<number | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const video = useRef<HTMLVideoElement>(null);
  const viewer = useRef("");

  useEffect(() => {
    let alive = true;
    ask<Room>("feedbackRoom", { action: "open", t: token }).then(({ data, error: why }) => {
      if (!alive) return;
      if (data?.closed) setNotice(data.message || "Feedback for this video is closed.");
      else if (safeUrl(data?.video_url)) setRoom(data as Room);
      else setNotice(why || "The video could not be opened. Please try again in a minute.");
    });
    return () => { alive = false; };
  }, [token]);

  const onComment = (value: string) => {
    // The note remembers the spot they were watching when they began to type.
    const now = video.current?.currentTime || 0;
    if (!comment && value && at === null && now > 1) setAt(Math.floor(now));
    setComment(value);
  };

  const send = async (event: React.FormEvent) => {
    event.preventDefault();
    if (sending) return;
    setSending(true);
    setError("");
    if (!viewer.current) viewer.current = viewerId();
    const { data, error: why } = await ask<Sent>("feedbackRoom", {
      action: "send", t: token, viewer_id: viewer.current, level, comment, name, stung, website, at_seconds: comment ? at : null,
    });
    setSending(false);
    if (data?.closed) { setRoom(null); setNotice(data.message || "Feedback for this video is closed."); return; }
    if (!data?.ok) { setError(why || "That did not send. Please try again."); return; }
    setSent(true);
    setComment(""); setAt(null); setStung(false); setLevel(null);
  };

  const field = "mt-2 w-full rounded-xl border border-black/20 bg-white p-3 text-base placeholder:text-black/45 focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/25";
  if (!room) return <PublicVideoShell><Notice>{notice || "Opening the video..."}</Notice></PublicVideoShell>;

  return (
    <PublicVideoShell>
      <h1 className="mt-5 text-2xl font-semibold leading-snug tracking-tight">{room.title}</h1>
      <p className="mt-1 text-sm text-black/60">Watch it, then tell us the truth.</p>
      <video ref={video} src={safeUrl(room.video_url)} controls playsInline preload="metadata" className="mt-4 max-h-[68vh] w-full rounded-2xl bg-black object-contain" />

      {sent ? (
        <div role="status" className="mt-5 rounded-2xl bg-white p-7 text-center shadow-sm">
          <p className="text-lg font-semibold">Got it. Thank you!</p>
          <button type="button" onClick={() => setSent(false)} className="mt-3 rounded-full border border-black/20 px-5 py-2 text-sm hover:border-[var(--accent)]">Add something else</button>
        </div>
      ) : (
        <form onSubmit={send} className="mt-5 rounded-2xl bg-white p-5 shadow-sm">
          <fieldset>
            <legend className="text-lg font-semibold">{room.question}</legend>
            <div className="mt-3 grid grid-cols-5 gap-1.5 sm:gap-2">
              {room.scale.map((s) => (
                <button key={s.level} type="button" aria-pressed={level === s.level} onClick={() => setLevel(level === s.level ? null : s.level)}
                  className={`flex min-h-[76px] flex-col items-center justify-start rounded-xl border px-0.5 py-2.5 text-[11px] leading-tight transition-colors sm:text-xs ${level === s.level ? "border-[var(--accent)] bg-[var(--accent)] text-white" : "border-black/20 hover:border-[var(--accent)]"}`}>
                  <span className="mb-1 text-xl font-semibold" aria-hidden="true">{s.level}</span>
                  {s.name}
                </button>
              ))}
            </div>
          </fieldset>

          <label htmlFor="fb-comment" className="mt-6 block text-lg font-semibold">What would make it better?</label>
          <textarea id="fb-comment" value={comment} onChange={(e) => onComment(e.target.value)} maxLength={room.comment_limit} rows={3} placeholder="Where did it lose you? What did you like?" className={field} />
          {comment && at !== null && (
            <button type="button" onClick={() => setAt(null)} className="mt-1 rounded-full border border-[var(--accent)]/50 px-3 py-1 text-xs">About {clock(at)} in the video. Tap to remove</button>
          )}

          <label htmlFor="fb-name" className="mt-5 block text-sm font-medium">Your name (you can skip this)</label>
          <input id="fb-name" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} autoComplete="name" className={field} />
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label>Leave this empty<input tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} /></label>
          </div>

          <label className="mt-5 flex items-start gap-3 text-sm">
            <input type="checkbox" checked={stung} onChange={(e) => setStung(e.target.checked)} className="mt-0.5 h-5 w-5 accent-[var(--accent)]" />
            Something in it hurt or felt mean
          </label>

          {error && <p role="alert" className="mt-4 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-900">{error}</p>}
          <button type="submit" disabled={sending || (level === null && !comment.trim() && !stung)} className="mt-6 w-full rounded-full bg-[var(--accent)] px-4 py-3.5 text-base font-semibold text-white disabled:bg-black/15 disabled:text-black/50">
            {sending ? "Sending..." : "Send"}
          </button>
          <p className="mt-3 text-center text-xs text-black/60">Only the {room.business_name || "Pyrigen"} team reads this. Other viewers do not see it.</p>
        </form>
      )}
    </PublicVideoShell>
  );
}
