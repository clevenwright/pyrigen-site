// "Meeting with Cleven" booking (Cleven 8 Dec 2026, built by the Website / GTM lane).
//
// Why it works this way:
// - The calendar is the Microsoft Bookings page "Meeting with Cleven" on Pyrigen's
//   Microsoft 365. It is set to "No self-service", so the only way in is this page.
// - Bookings only knows the staff member's own calendar. Cleven also keeps meetings
//   on admin@pyrigen.com, so every open time is also checked against the free/busy
//   of each mailbox in MEET_BUSY_MAILBOXES. A time busy on either one is never shown.
// - Bookings sends the confirmation email with the Teams link. We send no email.
// - Security review END-SEC (8 Dec 11:31): own Entra app, calendar read fenced to cwright@ and
//   admin@ in Exchange; Turnstile bot check; daily cap; refuse when the per-email check cannot run;
//   calendar by id only; open times reused for about a minute. The app can also reach Pyrigen's
//   other Bookings calendars (Bookings cannot be fenced to one); Security accepted that.
// - Same Microsoft Graph pattern as NameCalled360 (BeKnown360 base44/shared/booking.ts)
//   and VoiceReason coach-booking, rebuilt here as server code on pyrigen.com.
// - Secrets live only in Vercel environment settings. No secret, token or client id
//   is ever written to a log or a response.

const GRAPH = "https://graph.microsoft.com/v1.0";
export const WINDOW_DAYS = 21;
const LEAD_HOURS = 4;

export function settings() {
  const env = process.env;
  return {
    tenant: (env.MS_TENANT_ID || "").trim(),
    client: (env.MS_CLIENT_ID || "").trim(),
    secret: (env.MS_CLIENT_SECRET || "").trim(),
    // The one booking calendar this page may use, by its id (Security, 8 Dec).
    businessId: (env.MEET_BUSINESS_ID || "").trim(),
    // 25 Dec 2026: the /talk first call books on its own calendar, "Pyrigen Inc", so the
    // Microsoft confirmation email shows Pyrigen and "The Pyrigen team", not Cleven's own
    // founder page (Cleven, 25 Dec 05:09 CT). An env value overrides the default.
    talkBusinessId: (env.MEET_TALK_BUSINESS_ID || "PyrigenInc@pyrigen.com").trim(),
    staffEmail: (env.MEET_STAFF_EMAIL || "cwright@pyrigen.com").trim().toLowerCase(),
    dailyCap: Math.max(1, Number(env.MEET_DAILY_CAP) || 8),
    turnstileSecret: (env.TURNSTILE_SECRET_KEY || "").trim(),
    busyMailboxes: (env.MEET_BUSY_MAILBOXES || "cwright@pyrigen.com,admin@pyrigen.com")
      .split(",")
      .map((m) => m.trim().toLowerCase())
      .filter(Boolean),
  };
}

export function isConfigured() {
  const s = settings();
  return Boolean(s.tenant && s.client && s.secret && s.businessId && s.turnstileSecret);
}

let tokenCache = { token: "", expires: 0 };

async function token() {
  const s = settings();
  if (tokenCache.token && tokenCache.expires > Date.now() + 60_000) return tokenCache.token;
  const res = await fetch(`https://login.microsoftonline.com/${encodeURIComponent(s.tenant)}/oauth2/v2.0/token`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: s.client,
      client_secret: s.secret,
      scope: "https://graph.microsoft.com/.default",
      grant_type: "client_credentials",
    }),
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.access_token) throw new Error(`sign-in to Microsoft failed (${res.status})`);
  tokenCache = { token: data.access_token, expires: Date.now() + Number(data.expires_in || 3000) * 1000 };
  return tokenCache.token;
}

async function graph(path: string, init: { method?: string; body?: unknown; headers?: Record<string, string> } = {}) {
  const res = await fetch(`${GRAPH}${path}`, {
    method: init.method || "GET",
    headers: {
      authorization: `Bearer ${await token()}`,
      "content-type": "application/json",
      ...(init.headers || {}),
    },
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, data };
}

// "2026-12-08T17:00:00.0000000" (UTC, no zone) <-> milliseconds
function utcNaive(ms: number) {
  return new Date(ms).toISOString().replace("Z", "");
}
function parseUtc(dt: { dateTime?: string; timeZone?: string } | string | undefined) {
  const raw = typeof dt === "string" ? dt : dt?.dateTime;
  if (!raw) return null;
  const ms = Date.parse(/Z|[+-]\d\d:?\d\d$/.test(raw) ? raw : `${raw}Z`);
  return Number.isFinite(ms) ? ms : null;
}
function minutes(iso: string | undefined, fallback: number) {
  const m = /PT(?:(\d+)H)?(?:(\d+)M)?/.exec(iso || "");
  if (!m) return fallback;
  return Number(m[1] || 0) * 60 + Number(m[2] || 0) || fallback;
}

type Setup = { businessId: string; serviceId: string; staffId: string; durationMin: number; preMin: number; postMin: number };
const setupCache: Record<string, { at: number; value: Setup }> = {};

// The /talk first call (the only caller that passes a length) uses the team calendar
// when MEET_TALK_BUSINESS_ID is set; /meet always uses the main one.
function businessFor(callMinutes?: number) {
  const s = settings();
  return callMinutes && s.talkBusinessId ? s.talkBusinessId : s.businessId;
}

// If the team calendar cannot be read (not shared with this app yet, renamed), /talk
// keeps working on the main calendar instead of showing no times.
async function setup(callMinutes?: number): Promise<Setup> {
  const businessId = businessFor(callMinutes);
  const main = settings().businessId;
  if (businessId === main) return setupFor(main);
  try {
    return await setupFor(businessId);
  } catch (e) {
    console.error("meet/setup team calendar", e instanceof Error ? e.message : "error");
    return setupFor(main);
  }
}

async function setupFor(businessId: string): Promise<Setup> {
  const hit = setupCache[businessId];
  if (hit && Date.now() - hit.at < 10 * 60_000) return hit.value;
  const s = settings();
  const base = `/solutions/bookingBusinesses/${encodeURIComponent(businessId)}`;
  const [services, staff] = await Promise.all([graph(`${base}/services`), graph(`${base}/staffMembers`)]);
  if (!services.ok || !staff.ok) throw new Error("could not read the booking calendar setup");
  const service = (services.data.value || [])[0];
  const member = (staff.data.value || []).find(
    (m: { emailAddress?: string }) => String(m.emailAddress || "").toLowerCase() === s.staffEmail,
  );
  if (!service || !member) throw new Error("the booking calendar has no service or no staff member for Cleven");
  const value = {
    businessId,
    serviceId: String(service.id),
    staffId: String(member.id),
    durationMin: minutes(service.defaultDuration, 30),
    preMin: minutes(service.preBuffer, 0),
    postMin: minutes(service.postBuffer, 0),
  };
  setupCache[businessId] = { at: Date.now(), value };
  return value;
}

async function openBlocks(cfg: Setup, from: number, to: number) {
  const res = await graph(`/solutions/bookingBusinesses/${encodeURIComponent(cfg.businessId)}/getStaffAvailability`, {
    method: "POST",
    body: {
      staffIds: [cfg.staffId],
      startDateTime: { dateTime: utcNaive(from), timeZone: "UTC" },
      endDateTime: { dateTime: utcNaive(to), timeZone: "UTC" },
    },
  });
  if (!res.ok) throw new Error(`the booking calendar would not say when Cleven is free (${res.status})`);
  const blocks: { start: number; end: number }[] = [];
  for (const entry of res.data.value || []) {
    for (const item of entry.availabilityItems || []) {
      const status = String(item.status || "").toLowerCase();
      if (status && status !== "available" && status !== "slotsavailable" && status !== "slotavailable") continue;
      const start = parseUtc(item.startDateTime);
      const end = parseUtc(item.endDateTime);
      if (start != null && end != null && end > start) blocks.push({ start, end });
    }
  }
  return blocks;
}

// Busy time on every mailbox Cleven uses (cwright@ and admin@ by default).
async function busyBlocks(from: number, to: number) {
  const s = settings();
  const res = await graph(`/users/${encodeURIComponent(s.staffEmail)}/calendar/getSchedule`, {
    method: "POST",
    headers: { Prefer: 'outlook.timezone="UTC"' },
    body: {
      schedules: s.busyMailboxes,
      startTime: { dateTime: utcNaive(from), timeZone: "UTC" },
      endTime: { dateTime: utcNaive(to), timeZone: "UTC" },
      availabilityViewInterval: 30,
    },
  });
  if (!res.ok) throw new Error(`could not read Cleven's busy times (${res.status})`);
  const busy: { start: number; end: number }[] = [];
  for (const sched of res.data.value || []) {
    // A mailbox we cannot read must not quietly count as free.
    if (sched.error) throw new Error("one of Cleven's calendars could not be read");
    for (const item of sched.scheduleItems || []) {
      if (String(item.status || "").toLowerCase() === "free") continue;
      const start = parseUtc(item.start);
      const end = parseUtc(item.end);
      if (start != null && end != null) busy.push({ start, end });
    }
  }
  return busy;
}

export type Slot = { start: string };

// 24 Dec 2026 (Cleven: "Can it be 15 minutes?"): the AI Studio first call on /talk is
// 15 minutes. Founder meetings on /meet keep the Bookings service length. Only these
// lengths are accepted; anything else falls back to the service length.
export const FIRST_CALL_MINUTES = 15;
export function callLength(value: unknown): number | undefined {
  return Number(value) === FIRST_CALL_MINUTES ? FIRST_CALL_MINUTES : undefined;
}

let slotCache: Record<string, { at: number; slots: Slot[] }> = {};

// Open times are reused for about a minute so heavy traffic does not hammer Microsoft (Security, 8 Dec).
export async function openSlots(fresh = false, minutes?: number): Promise<Slot[]> {
  const key = String(minutes || "service");
  const hit = slotCache[key];
  if (!fresh && hit && Date.now() - hit.at < 60_000) return hit.slots;
  const slots = await computeSlots(minutes);
  slotCache[key] = { at: Date.now(), slots };
  return slots;
}

async function computeSlots(minutes?: number): Promise<Slot[]> {
  const cfg = await setup(minutes);
  const now = Date.now();
  const from = now;
  const to = now + WINDOW_DAYS * 86_400_000;
  const [blocks, busy] = await Promise.all([openBlocks(cfg, from, to), busyBlocks(from, to)]);
  const dur = (minutes || cfg.durationMin) * 60_000;
  const pre = cfg.preMin * 60_000;
  const post = cfg.postMin * 60_000;
  const step = 30 * 60_000;
  const earliest = now + LEAD_HOURS * 3_600_000;
  const seen = new Set<number>();
  for (const b of blocks) {
    let at = Math.ceil((b.start + pre) / step) * step;
    for (; at + dur + post <= b.end; at += step) {
      if (at < earliest) continue;
      const s = at - pre;
      const e = at + dur + post;
      if (busy.some((x) => x.start < e && x.end > s)) continue;
      seen.add(at);
    }
  }
  return [...seen].sort((a, b) => a - b).slice(0, 400).map((ms) => ({ start: new Date(ms).toISOString() }));
}

// Windows zone names for the customer's time zone in the Bookings email; unknown
// zones are left out rather than guessed.
const WINDOWS: Record<string, string> = {
  "America/New_York": "Eastern Standard Time",
  "America/Detroit": "Eastern Standard Time",
  "America/Toronto": "Eastern Standard Time",
  "America/Chicago": "Central Standard Time",
  "America/Denver": "Mountain Standard Time",
  "America/Phoenix": "US Mountain Standard Time",
  "America/Los_Angeles": "Pacific Standard Time",
  "America/Anchorage": "Alaskan Standard Time",
  "Pacific/Honolulu": "Hawaiian Standard Time",
  "Europe/London": "GMT Standard Time",
  "Europe/Paris": "W. Europe Standard Time",
  "Europe/Berlin": "W. Europe Standard Time",
  "Asia/Kolkata": "India Standard Time",
  UTC: "UTC",
};

// Cloudflare Turnstile bot check (Security, 8 Dec). No answer from Cloudflare means no booking.
export async function humanCheck(tokenFromPage: string, ip: string) {
  const s = settings();
  if (!tokenFromPage) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret: s.turnstileSecret, response: tokenFromPage, remoteip: ip }),
    cache: "no-store",
  }).catch(() => null);
  if (!res || !res.ok) return false;
  const data = await res.json().catch(() => ({}));
  return data.success === true;
}

const PAGE_TAG = "Booked on pyrigen.com/meet";

function chicagoDay(ms: number) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(new Date(ms));
}

export async function book(input: { startMs: number; name: string; email: string; notes: string; timeZone: string; minutes?: number }) {
  const cfg = await setup(input.minutes);
  const length = input.minutes || cfg.durationMin;
  const base = `/solutions/bookingBusinesses/${encodeURIComponent(cfg.businessId)}`;

  // One upcoming meeting per email address, so one person cannot fill the calendar.
  const now = Date.now();
  const upcoming = await graph(
    `${base}/calendarView?start=${encodeURIComponent(new Date(now).toISOString())}&end=${encodeURIComponent(
      new Date(now + WINDOW_DAYS * 86_400_000).toISOString(),
    )}`,
  );
  // If this check cannot run, nothing is booked (Security, 8 Dec).
  if (!upcoming.ok) throw new Error(`could not check upcoming meetings (${upcoming.status})`);
  type Appt = { customers?: { emailAddress?: string }[]; additionalInformation?: string; createdDateTime?: string };
  const list: Appt[] = upcoming.data.value || [];
  const mine = list.some((a) =>
    (a.customers || []).some((c) => String(c.emailAddress || "").toLowerCase() === input.email.toLowerCase()),
  );
  if (mine) return { ok: false as const, reason: "already" as const };

  // Daily cap on new bookings from this page (MEET_DAILY_CAP, default 8). When Microsoft does not
  // say when a meeting was made, every upcoming page booking counts, which only makes the cap stricter.
  const today = chicagoDay(now);
  const madeToday = list.filter(
    (a) => String(a.additionalInformation || "").includes(PAGE_TAG) && (!a.createdDateTime || chicagoDay(Date.parse(a.createdDateTime)) === today),
  ).length;
  if (madeToday >= settings().dailyCap) return { ok: false as const, reason: "full_today" as const };

  // The time must still be open on every calendar right now.
  const open = await openSlots(true, input.minutes);
  if (!open.some((s) => Date.parse(s.start) === input.startMs)) return { ok: false as const, reason: "taken" as const };

  const windows = WINDOWS[input.timeZone];
  const res = await graph(`${base}/appointments`, {
    method: "POST",
    body: {
      "@odata.type": "#microsoft.graph.bookingAppointment",
      isLocationOnline: true,
      additionalInformation: input.minutes ? `${PAGE_TAG} (/talk, ${input.minutes}-minute first call)` : PAGE_TAG,
      optOutOfCustomerEmail: false,
      smsNotificationsEnabled: false,
      serviceId: cfg.serviceId,
      staffMemberIds: [cfg.staffId],
      startDateTime: { dateTime: utcNaive(input.startMs), timeZone: "UTC" },
      endDateTime: { dateTime: utcNaive(input.startMs + length * 60_000), timeZone: "UTC" },
      ...(windows ? { customerTimeZone: windows } : {}),
      customers: [
        {
          "@odata.type": "#microsoft.graph.bookingCustomerInformation",
          name: input.name,
          emailAddress: input.email,
          notes: input.notes,
          ...(windows ? { timeZone: windows } : {}),
        },
      ],
    },
  });
  if (res.ok) {
    slotCache = {};
    return { ok: true as const, durationMin: length };
  }
  if (res.status === 409) return { ok: false as const, reason: "taken" as const };
  throw new Error(`the booking calendar would not take this time (${res.status})`);
}
