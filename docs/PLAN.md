# Skill Arena: assessment

## Architecture
Next.js + TypeScript + Tailwind, Supabase (Postgres, Auth, Storage, Row Level Security), Vercel, GitHub. No better alternative needed.
Competition scoring runs only on the server; the browser sends moves, never scores.

## Folders
app/ pages (later app/admin, app/api) · components/ · lib/ (later lib/games, lib/scoring) · supabase/migrations (Phase 2) · public/ · docs/

## Accounts
GitHub, Supabase, Vercel, a domain registrar, an email (SMTP) provider for sign-up and reset mail.

## Costs (USD, checked December 2026)
- Building: free tiers. Free Supabase projects pause after a week of low activity.
- Live: Vercel Pro $20/month per member (free Hobby is non-commercial only) + Supabase Pro from $25/month, about $45/month plus usage.
- Extra: domain, email, lawyer (get quotes). Developer fees if you hire.

## Security
Row Level Security, MFA for admins, role checks on the server, rate limits, input validation, append-only audit log, tested backup restores.
POPIA: collect little, publish a privacy notice, register an Information Officer, plan breach notification. 18+ at launch (a tick box is not age verification).

## Legal (for your lawyer; not legal advice)
- Do prize competitions fall under the Consumer Protection Act s36, the National Gambling Act, or neither? s36 covers prizes by lot or chance, so also review any tie-break that uses a draw.
- Terms, rules, tax, sponsor conditions.

## Likely problems
- Cheating: bots, solvers and searching for answers cannot be fully prevented.
- Mobile network delay affects timing; measure on the server and design tie-breaks for it.
- Logo Detective: use invented or licensed logos, as real brands raise trademark risk.
- Question banks need ongoing writing and checking.

## Roadmap
1 foundation UI · 2 database, auth, dashboard · 3 first three games · 4 other seven, leaderboards · 5 admin and anti-cheat · 6 security, performance, PWA, launch
