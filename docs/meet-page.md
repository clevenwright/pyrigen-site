# pyrigen.com/meet: how it works (for the next agent)

Live since 9 Dec 2026 (PR #20). Owner: Website / GTM lane. Security review END-SEC-GTM-0102: PASS.

## What it does
- Shows open 30-minute times from the Microsoft Bookings calendar "Meeting with Cleven" (MeetingwithCleven@pyrigen.com).
- Hides any time that is busy on cwright@pyrigen.com or admin@pyrigen.com.
- Books a Teams meeting through Bookings; Bookings sends the confirmation email.

## Safety (Security, 8 Dec 2026)
- Cloudflare Turnstile is checked on the server; no answer from Cloudflare means no booking.
- MEET_DAILY_CAP (default 8) new bookings per day from this page.
- One upcoming meeting per email; if that check cannot run, nothing is booked.
- Calendar is pinned by MEET_BUSINESS_ID; the page shows "being connected" if it is missing.
- Open times are cached about 60 seconds; booking re-checks fresh times.

## Microsoft setup
- Entra app "Pyrigen Meet Page (pyrigen.com/meet)", app id c77df94d-a586-4dad-b27f-2fccf4e03bc2.
- Entra permission: BookingsAppointment.ReadWrite.All only. It can reach every Bookings calendar in the tenant (Microsoft cannot fence it to one); Security accepted this.
- Calendar read is NOT granted in Entra. It is granted in Exchange (RBAC for Applications):
  scope "Meet Page Mailboxes" = members of meetpage-calendars@pyrigen.com (cwright@, admin@),
  role assignment "Meet Page Calendars Read" = "Application Calendars.Read".
  Checked 9 Dec 2026: cwright@ and admin@ in scope, mstallworth@ out of scope.
- Do not add a Calendars permission in Entra: it would bypass the Exchange fence.
- Client secret expires about 7 Jun 2027. Make a new one in Entra and replace MS_CLIENT_SECRET in Vercel before then.

## Vercel settings (pyrigen-site, Production), names only
MS_TENANT_ID, MS_CLIENT_ID, MS_CLIENT_SECRET (secret), MEET_BUSINESS_ID, MEET_DAILY_CAP,
NEXT_PUBLIC_TURNSTILE_SITE_KEY (public), TURNSTILE_SECRET_KEY (secret).
Optional: MEET_STAFF_EMAIL (default cwright@pyrigen.com), MEET_BUSY_MAILBOXES (default cwright@,admin@).
