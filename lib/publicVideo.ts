// The two public video pages: /feedback/<secret> and /watch/<id>?t=<secret> (26 Dec 2026).
//
// Why they live here: Cleven asked for a feedback link that anyone can open ("make that in a
// way where it's public ... just open, till we turn it off"). TrendCast360 is a private app, so
// its host sends every signed-out visitor to a login page. Security (END-SEC-GTM-0854) preferred
// showing the page here over opening the whole app. These two server functions already answer
// people who are not signed in, and they decide what a visitor may see. This site keeps nothing:
// no key, no cookie, no copy of what people write.
const SERVER = "https://app.trendcast360.com/functions";

export type Answer<T> = { data?: T; error?: string };

export async function ask<T>(name: "feedbackRoom" | "watchPiece", body: object): Promise<Answer<T>> {
  try {
    const res = await fetch(`${SERVER}/${name}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      credentials: "omit",
      referrerPolicy: "no-referrer",
      cache: "no-store",
    });
    const json = await res.json().catch(() => null);
    if (!res.ok || !json) return { error: json?.error || "Something went wrong. Please try again in a minute." };
    return { data: json as T };
  } catch {
    return { error: "We could not reach the page. Check your internet and try again." };
  }
}

// Only a real web address may be put in the video player.
export const safeUrl = (u?: string) => (u && /^https:\/\//.test(u) ? u : "");
export const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
