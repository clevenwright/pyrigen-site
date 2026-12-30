// pyrigen.com/go/CODE (29 Dec 2026). Cleven: "count clicks and posts in Trendcast".
//
// The short link in our social posts. It asks TrendCast360 where the link goes, which adds one to
// a number, and sends the visitor on. Nothing about the visitor is passed along or kept: only the
// code and "count this" leave here. The browser name is looked at once, here, so the preview
// robots of Facebook, LinkedIn and X are not counted as people. It is not saved.
//
// The far end must be one of our own sites, checked there and again here, so this can never be
// used to send people somewhere bad. Anything wrong lands on our home page, never on an error.
const ASK = "https://app.trendcast360.com/functions/openLink";
const HOME = "https://www.pyrigen.com/";
const OUR_SITES = ["pyrigen.com", "namecalled360.com", "voicereason.ai", "watchmesell.com", "revthunder.com", "trendcast360.com", "loudporch.com", "goatpresentations.com"];
const ROBOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|facebookcatalog|meta-external|whatsapp|telegram|skype|embedly|curl|wget|python|headless|scan|monitor/i;

export const dynamic = "force-dynamic";

function ours(address: unknown): string {
  try {
    const url = new URL(String(address || ""));
    const known = OUR_SITES.some((site) => url.hostname === site || url.hostname.endsWith(`.${site}`));
    return url.protocol === "https:" && known && !url.pathname.startsWith("/go/") ? url.toString() : "";
  } catch {
    return "";
  }
}

async function send(code: string, count: boolean): Promise<Response> {
  let to = "";
  if (/^[a-z0-9-]{8,22}$/.test(code)) {
    try {
      const res = await fetch(ASK, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, count }),
        cache: "no-store",
        signal: AbortSignal.timeout(6000),
      });
      if (res.ok) to = ours((await res.json())?.to);
    } catch {
      // The visitor still gets a page.
    }
  }
  return new Response(null, { status: 302, headers: { Location: to || HOME, "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } });
}

type Ctx = { params: Promise<{ code: string }> };

export async function GET(req: Request, { params }: Ctx) {
  const agent = req.headers.get("user-agent") || "";
  return send((await params).code, Boolean(agent) && !ROBOT.test(agent));
}

// Link checkers ask with HEAD. They get the same answer and are not counted.
export async function HEAD(_req: Request, { params }: Ctx) {
  return send((await params).code, false);
}
