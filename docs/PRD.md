# PRD: Women's Investing Homepage (prototype)

Working name: **Sakhi** (a placeholder, see Open questions) · Owner: @rudresh · Draft v0.1, 28 Nov 2026
Source of truth for the reasoning: *Women's Investing Homepage, Core Reasoning Doc* (28 Nov 2026). This PRD turns that reasoning into what the prototype must do.

---

## 1. Summary

A single web homepage that is a woman's money home across four stages of wealth. Every visitor gets a free, honest answer about her own money, then is asked for one small, consented thing that moves her one step closer to investing. The hero leads with **S2, the woman already investing but scattered**, because she converts fastest, brings the largest first ticket and feeds the other segments.

The prototype exists to (a) show the homepage working end to end on a phone and a laptop, and (b) show the reasoning behind every block, on demand, beside the block itself.

## 2. Problem

- PL's current homepage sorts visitors by customer type (Individual, NRI, Institution, Family Office) and leads with scale. Nothing on it speaks to a beginner or to women.
- Women in India are a large and growing investor base (1.61 crore women MF investors; 34.5% of individual AUM against 26.4% of investors, AMFI–CRISIL 2026), yet 47% seek family advice on money decisions (DBS–CRISIL) and their top fear is being cheated, not market risk (SEBI Investor Survey 2025).
- The homepage is often the first and only session. It must earn trust before it asks for anything, on the web, with nothing to install.

## 3. Goals and non-goals

**Goals (prototype)**

1. Route any individual woman to the right door by her situation, not by product name.
2. Deliver a free answer in under two minutes for S2: a portfolio check with one finding in full.
3. Capture one consented next step per door (OTP, KYC start or reminder, advisor booking, private RM request).
4. Answer the approver (husband, father, brother) on the same page, with a one-tap share.
5. Show the reasoning for each block when asked, without cluttering the default view.
6. Work in English and Hindi from day one; fast on a cheap phone and a slow connection.

**Non-goals (prototype)**

- Real holdings fetch (MF Central, CAMS/KFin, account aggregator). Sample data only, clearly labelled.
- Real KYC, account opening, payments or bank mandate.
- Real WhatsApp, SMS or callback delivery.
- Institutional, NRI or family-office journeys (they link out to PL's existing pages).
- Login and saved sessions.

## 4. Users

| Segment | Persona | Holds | The ask |
| --- | --- | --- | --- |
| S1 Never invested | Rekha, 34, Nashik, Marathi | Savings, FD, gold, LIC | Start KYC, or "remind me" |
| **S2 Investing, scattered (lead)** | Meghna, 31, Pune, Hindi/English | 6 funds, 3 apps, a few lakh | One OTP to check her funds |
| S3 Wealth built | Dr. Kavita, 44, Hyderabad | Near ₹50 lakh PMS minimum | Book a named advisor |
| S4 Large, complex | Farida, 52, Surat | Above ₹1 crore AIF minimum | Private request to a senior RM |
| Approver | Rakesh, any segment | n/a | Answers: regulated? withdraw? who? cost? |

## 5. Scope: what the prototype ships

Priority: **P0** must be in the first demo, **P1** should be, **P2** later.

### 5.1 Page blocks

| # | Block | Requirement | Pri |
| --- | --- | --- | --- |
| 1 | Top bar | Wordmark; language toggle (English, हिन्दी); "Talk to someone"; "Show reasoning" toggle | P0 |
| 2 | Hero | S2 headline, one line, one primary action ("Check my investments, free"), terms line stating free, one OTP, nothing to download. Secondary link to the situation doors | P0 |
| 3 | Portfolio check (S2) | Working flow: PAN + mobile, OTP, report. See 5.2 | P0 |
| 4 | Situation doors | Four plain-language choices, each with its free answer and its one ask. See 5.3 | P0 |
| 5 | Proof she can check | Step-by-step: verify registrations on SEBI and AMFI herself, with links to the official search pages | P0 |
| 6 | What you pay and why | Cost of advice in rupees on a worked example; the staying-invested data with its caveat; "you can always switch" | P1 |
| 7 | For the person you'll show this to | The approver's four questions answered as rows; one-tap share (WhatsApp, native share) | P0 |
| 8 | Help that stays | Callback in her language or "remind me", consented, with a resume link promise | P1 |
| 9 | Footer | Registrations (slots until supplied), standard risk statement, sources, prototype disclaimer | P0 |
| – | Women like her | Short videos and voice notes | P2, needs real recordings |

### 5.2 S2 portfolio check flow (P0)

1. She enters PAN (validated: 5 letters, 4 digits, 1 letter) and the mobile registered with her funds (10 digits, starts 6 to 9).
2. "Send OTP" calls `POST /api/check/start`. The prototype returns a masked number and shows the demo OTP on screen.
3. She enters the 6-digit OTP. `POST /api/check/verify` returns a **sample** report.
4. Report shows: funds, apps and total value (sample); **one finding explained in full** (overlap, with the shared-holdings figure and what to do); the other findings **listed by name with one line each** (goal gap, idle money, concentration), details unlocked with an account or advisor call.
5. Next steps: "Open my account" (short confirmation, since PAN and KYC are known) and "Talk it through with an advisor". "Share this summary" sends a plain-text summary via WhatsApp.
6. **Healthy branch:** if the portfolio is healthy, say so plainly, name what she got right, show her next level, and ask if she knows someone just starting (S1 referral).
7. Demo control: a PAN ending in **H** returns the healthy branch.

Errors: wrong format, wrong OTP (3 tries), expired OTP (5 min). Each error says what happened and what to do.

### 5.3 Situation doors (P0)

| Door (her words) | Free answer | The ask |
| --- | --- | --- |
| "I haven't started yet" | "Check us before you pay": 3 checks she can do herself; a money map of where savings usually sit (FD, gold, LIC) and what each is for | Start KYC, or "Not ready, remind me" (callback in her language) |
| "I invest but I'm not sure it's working" | Jumps to the portfolio check | One OTP |
| "I've built real savings and want them managed" | PMS myth-buster (what it is, who it suits, what it costs, stocks in her own name) + 3-question fit self-check with a result | Book a meeting with a named advisor; "bring your CA or spouse" |
| "My wealth is complex, I want a private conversation" | Short note on what is managed for families and businesses | Private request to a senior RM (name, mobile, preferred time) |

### 5.4 Source-aware greeting (P1)

URL parameters set the tone: `?from=friend&by=<name>` adds "<name> sent you this" to the hero, only when the sender agreed (the share flow sets it). `?lang=hi` opens in Hindi. With no parameter, language follows the browser's `Accept-Language`.

### 5.5 Reasoning layer (P0)

`?why=1` (the "Show reasoning" toggle) reveals a margin note on each block: which segment it serves, the decision it carries, the data behind it. Off by default. Works without JavaScript.

## 6. Experience principles (from the reasoning doc)

Speak to her, never down; her language, spoken style; value before any ask; trust as proof she can check, not scale; design for the approver; rehearse the bank step; nothing to download; honest about regular plans; never knock a competitor.

## 7. Design system

Built with the **Hallmark** skill (`.claude/skills/hallmark`) to avoid generated-looking defaults.

- Theme **Specimen**: warm oat paper, warm near-black ink, Bodoni Moda display over Geist body, square 1px rules, one ink-blue signal under 5% of any screen. It reads as a careful printed document: proof, not hype.
- Shape **Narrative Workflow**: the page reads as one conversation in numbered stages (checked, your situation, proof, cost, for the person you'll show this to).
- Hero **Corridor**: one centred column, headline of seven words or fewer, one sentence, one action.
- Floor rules: tokens for every colour and font, visible focus on every control, reduced-motion fallbacks, no invented numbers or testimonials, about 80 words per screen.
- Devanagari: Noto Serif and Noto Sans Devanagari as script fallbacks in the font tokens, loaded only when needed.
- Lint: `node .claude/skills/hallmark/scripts/sloplint.mjs app --render --url http://localhost:3000`.

## 8. Technical approach

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 App Router, TypeScript, React Server Components by default |
| Styling | Plain CSS: Hallmark `tokens.css` + `base.css` + one page stylesheet. No UI kit |
| Fonts | `next/font/google` (self-hosted, `display: swap`) |
| State | URL parameters for language, reasoning and source; client components only for the check, the doors, the fit check, the forms and share |
| API | Route handlers: `/api/check/start`, `/api/check/verify`, `/api/callback`. In-memory, sample data, no storage |
| Hosting | Vercel (preview per branch) |
| Performance budget | First useful answer under 2 s on a mid-range phone on 4G; JS under 100 KB gzipped on the homepage |
| Accessibility | WCAG 2.2 AA; keyboard-complete; 16px minimum body; 44px minimum targets |

### Production path (not in prototype)

Holdings via MF Central / CAMS-KFin CAS or an account aggregator with explicit OTP consent; OTP via a DLT-registered SMS provider; WhatsApp Business API with approved templates and opt-in; progress saved against the verified number; analytics events per section 9.

## 9. Metrics

Headline: **share of visits that complete their door's ask**. Targets to be agreed.

| Segment | Ask completed | Leading signals | Downstream |
| --- | --- | --- | --- |
| S1 | KYC started or "remind me" opted in | Door chosen, money map opened, proof section opened | KYC approved, first investment, investing at 90 days |
| S2 | OTP consent | Hero click, PAN entered, report viewed | Account opened, money moved in, S2 refers S1 |
| S3 | Advisor meeting booked | Myth-buster read, fit check done | Meeting held, PMS opened |
| S4 | Private RM request sent | Door chosen | RM conversation held |
| All | Share sent | Approver section opened | Shared links bringing a new visitor |

Guardrails: opt-outs and complaints after reminders; drop-off at the bank step; time to first useful answer on a slow connection; share of visits that switch language.

Prototype instrumentation: `data-event` attributes on every ask so analytics can be wired later without markup changes.

## 10. Compliance checks before anything ships

- Portfolio-check wording must stay analysis, not personalised "sell this fund" advice (adviser registration question).
- Consent and data use statement on the OTP step; retention stated.
- WhatsApp opt-in and templates; recorded consent for callbacks.
- Payments from her own account; exceptions confirmed.
- Women without a PAN: helper route (P2).
- Advertising: illustrations labelled illustrative; PMS performance only in the standard format; no comparison with named platforms.

## 11. Open questions

1. Product name and hero line (working: "Sakhi"; "Not sure your investments are working?").
2. Which regional languages after Hindi, from actual usage (candidates: Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Malayalam, Odia).
3. Lead with the honest cost of regular plans, or stay quiet? Current position: be honest, in rupees.
4. PL's registration numbers (SEBI PMS, AMFI ARN) for the proof block: needed from PL.
5. Real voice notes and videos of women investors for "Women like her".

## 12. Milestones

| # | Milestone | Contents |
| --- | --- | --- |
| M0 | Skeleton (this commit) | PRD, Next.js app, Hallmark theme, hero and nav |
| M1 | P0 complete | Portfolio check, doors, proof, approver, footer, reasoning layer, Hindi |
| M2 | P1 complete | Cost block, help that stays, source-aware greeting, lint clean, Vercel preview |
| M3 | Interview-ready | Six-slide deck alongside, demo script, mobile pass on a low-end Android |
