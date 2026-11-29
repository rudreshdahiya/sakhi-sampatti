# PRD: Sakhi Sampatti, a women's investing homepage (prototype)

Name: **Sakhi Sampatti** (सखी संपत्ति; Marathi सखी संपत्ती) · Owner: @rudresh · Draft v0.5, 28 Nov 2026 ("I figured it out": four sections, Ask and Share sheets, four languages, themes)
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

Revised after review (v0.2): every block must pass the **space test** (her problem, what it pushes down, why this form and not a line or a link, what she does, the business value). Blocks are unnumbered: she can enter anywhere.

| Block | Requirement | Pri |
| --- | --- | --- |
| Top bar | One row at every width: wordmark; language (English, हिन्दी); a visible "Show the reasoning" toggle; "Talk to someone" (desktop) | P0 |
| Hero | Leads with the dependence pain: "Stop asking around. Check it yourself." Her unanswered questions to a colleague, then a sample answer from the check. One primary action; "One OTP. Nothing to download." | P0 |
| See what the check finds (S2) | A **sample report first**, the PAN form one tap later (value before the ask). Three short steps explain consent; on phones they come before the widget. See 5.2 | P0 |
| Start from where you are | Four doors in her words. Door 2 opens the check **in place**. See 5.3 | P0 |
| Check us before you trust us | One block merged from "proof" and "for the person you'll show this to": regulated (SEBI, slot), who we are (ARN, slot), where the money sits, can it come out, what it costs (one example row); one-tap share | P0 |
| Talk to someone | Call, WhatsApp or remind-me, with consent. A block on desktop; on phones it lives in the bottom bar and opens as a sheet | P1 |
| Footer | Prototype disclaimer, standard risk statement, sources | P0 |
| – | Women like her (voice notes, videos) | P2: left out until there are real recordings; see Open questions |

Cost of advice moved out of its own block: one row in the trust block, and her own rupee figure inside her report.

### 5.2 S2 portfolio check flow (P0)

0. She sees a sample report first ("this is what you'll see"), then taps "Check my own funds".
1. She enters PAN (validated: 5 letters, 4 digits, 1 letter), the mobile registered with her funds (10 digits, starts 6 to 9) and, optionally, the one goal she is saving for most (home, children's education, retirement, not sure).
2. "Send OTP" calls `POST /api/check/start`. The prototype returns a masked number and shows the demo OTP on screen.
3. She enters the 6-digit OTP. `POST /api/check/verify` returns a **sample** report.
4. Report shows: funds, apps and total value (sample); **one finding explained in full** (overlap: "you're paying for three funds but getting about one fund's spread"); **questions to take to an advisor**, never a personalised "stop these SIPs"; the other findings **listed by name with one line each**. A statement cannot know her goals, so the goal line depends only on what she told us. Her own cost of advice in rupees ("for example, 1% a year on your ₹X is about ₹Y"), with the staying-invested study and its caveat.
5. Next steps: "Open my account" (short confirmation, since PAN and KYC are known) and "Talk it through with an advisor". "Share this summary" sends a plain-text summary via WhatsApp.
6. **Healthy branch:** if the portfolio is healthy, say so plainly, name what she got right, show her next level, and ask if she knows someone just starting (S1 referral).
7. Demo control: a PAN ending in **H** returns the healthy branch.

Errors: wrong format, wrong OTP (3 tries), expired OTP (5 min). Each error says what happened and what to do.

### 5.3 Situation doors (P0)

The doors stay a list, not a carousel: hiding three of four choices behind a swipe defeats choosing. On phones the bottom bar's "My situation" also opens them as a sheet in thumb reach.

| Door (her words) | Free answer | The one ask |
| --- | --- | --- |
| "I haven't started yet" | **Where your money goes**, in four steps: your bank → the fund house (not us) → units in your name → back to your bank on any working day. Answers "where does it go" and "can it disappear" in one picture. Social proof from public data only: "1.61 crore women in India already invest in mutual funds" (AMFI-CRISIL). | Start KYC, or "Not ready, remind me" |
| "I invest, but is it working?" | The check opens in place, at the form | One OTP |
| "I want my savings managed" | **"You stay in charge. We do the work."** Stocks in her own demat, a named manager, regular reports, a consistent process and 80+ years. No promise of returns; past performance only in SEBI's standard format. Product comparison (5.7) and the 3-question fit check | Book a named advisor; bring her CA or spouse |
| "Complex wealth, privately" | **"You built this. Let's make it build what comes next."** Private, senior, unhurried. AIF lock-ins and suitability explained, never urged ("don't think twice" was dropped). Product comparison (5.7) | Private request to a senior RM |

### 5.3a The gender lens (shown per door with `?why=1`)

| Segment | What anyone here faces | What women add | How the page answers |
| --- | --- | --- | --- |
| S1 | Doesn't understand investing | Fear of losing "her" money, no one to ask without being judged, money kept private | The money's journey in 4 steps; how many women already invest; a reminder, not pressure |
| S2 | Scattered, unsure portfolio | Keeps asking a male friend, who tires of it; feels dependent | "Stop asking around": check it yourself, then share the result if she wants |
| S3 | No time to manage wealth | Wants help without a new dependency; needs to trust whoever she hires | You stay in charge; stocks in your name; 80 years; a named manager |
| S4 | Complexity, privacy | Has to be taken seriously as the decision-maker, not the "wife of" | Private, senior, unhurried; speaks to her as the owner |

### 5.4 Source-aware greeting (P1)

URL parameters set the tone: `?from=friend&by=<name>` adds "<name> invests here and sent you this" to the hero, only because the sender chose to share it. **No "connect your socials to see your friends"**: many women keep money private, sometimes from people in their feed, and showing a friend's investing raises consent problems under India's data protection law. A count of women on the platform appears only once there is a real one. `?lang=hi` opens in Hindi. With no parameter, language follows the browser's `Accept-Language`.

### 5.5 Reasoning layer (P0)

`?why=1` (the "Show the reasoning" toggle, a dashed pill in the nav at every width) reveals the **space test** on each block: her problem, what it pushes down, why this form and not a line or a link, what she does, the business value. Off by default. Works without JavaScript. For an interview, send the `?why=1` link directly.

### 5.6 Mobile first (P0)

- **Hero order on phones:** headline, a two-bubble chat, then the button, all on the first screen. The friend's reply carries the emotion ("haha again? just put it in an index fund yaar. busy, will check later"): kind but busy, never a villain, because he is often the approver we need on side. The brand line is "you don't have to depend". Chat-like, not a WhatsApp copy: own colours, no green, no ticks, no phone frame.
- **Motion, once:** GSAP (`useGSAP` only) plays the hero chat in about two seconds; reduced motion shows the finished chat; no scroll-triggered fades, no pinning, no ScrollSmoother.
- **Bottom bar** appears only after she scrolls past the hero's buttons, so it never covers the chat. Three thumb-zone actions: the section's action, "My situation" (door sheet), "Talk" (help sheet).
- **Tap states:** every tappable element answers on touch-down (`scale(0.97)` plus a background shift; under reduced motion the background shift stays); the browser's blue tap flash is off.
- **Peek-ahead:** horizontal cards are 82% of the viewport so the next one shows.

- Page about 6 phone screens at 375px (was about 8): blocks merged, half the vertical air between blocks on phones.
- One-row nav; language as EN / हि; reasoning toggle stays visible.
- A bottom bar on phones: the action for the section she is in ("Check my funds", or "Send this page" in the trust block) plus "Call or WhatsApp", which opens the help form as a sheet. The bar steps aside while she is in a form so it never covers a button.
- Test inside WhatsApp and Instagram in-app browsers before launch: native share, `wa.me` links and OTP autofill behave differently there.

### 5.7 Product comparison (P0)

Mutual fund vs PMS vs AIF, as swipe cards (Embla) with a counter, inside doors 3 and 4 only, opening on the product that door is about. Rows: minimum, what you own, who decides, taking money out, fees, who it suits. Facts only; minimums are SEBI's (PMS ₹50 lakh, AIF ₹1 crore for most investors).

### 5.8 Assistant on Sarvam (P2, proposed)

Sarvam's strength is Indian languages and voice, and voice notes are how many women already ask about money. Two places: the FAQ, and the S3 fit questions as a conversation. Guardrails: answers only from vetted FAQ content; no personalised "buy this" advice and never expected returns; hands over to a human when unsure. For the interview, a tightly scripted demo, not an open-ended bot.

### 5.9 Voice (v0.4)

**The core insight, true for women and not for men:** most women already manage money. They run the household budget to the last rupee, keep savings aside, buy gold at the right time and run kitty funds. Investing treats that skill as if it doesn't count, so she asks a man, and asking costs her: she gets explained to, she is asked "why do you need to know?", her savings stop being private, and she stays dependent. **The brand doesn't rescue her. It recognises a skill she already has, and extends it.**

Rules for every line:
- Affirm before you inform: start from what she already does well.
- "आप", never "तुम". Never "don't worry", "it's easy", "even beginners", "ladies".
- Her goals are her own: her home, her parents, her business, her retirement (children's education is one option, not the default; never shopping).
- She decides. We explain, show and do the work.

| | Line (EN) | Line (HI) |
| --- | --- | --- |
| Hero | You manage every rupee at home. Your investments are next. | घर का हर रुपया आप संभालती हैं। अब निवेश की बारी। |
| S1 | You've been saving for years. Now let that saving grow, at your pace. | सालों से आप बचत कर रही हैं। अब वो बचत बढ़ भी सकती है, आपकी रफ़्तार से। |
| S2 | You started investing on your own. Now see the whole picture on your own. | निवेश आपने ख़ुद शुरू किया। अब पूरी तस्वीर भी आपके हाथ में। |
| S3 | You built this. Hand us the work; the decisions stay yours. | यह आपने बनाया है। काम हमें सौंपिए, फ़ैसले आपके रहेंगे। |
| S4 | You decide. We'll brief you, not around you. | फ़ैसला आपका है। जानकारी भी सीधे आपको। |
| Approver | She's checked this herself. Here's what you'd want to know. | उन्होंने यह ख़ुद जाँचा है। यहाँ वो सब है जो आप जानना चाहेंगे। |

The hero chat keeps the friend but changes the ending: she asks once, he is kind but busy, and the last bubble is hers, "Got it, I'll sort it out": independence, not a rebuke.

### 5.10 Structure v0.5: "I figured it out"

The whole page is one story: she figured it out. Mobile first at 375px; each section is one idea and one action, and ends on her own result line.

| Block | What it holds | Her action | Result line |
| --- | --- | --- | --- |
| Hero | Headline; chat with "Rohit, office" (kind, too busy: "haha sure, let me check later 😅 back to back reviews"); her last bubble "Got it, I figured it out."; line "You can figure your money out. Right here, on your own." | See my funds | – |
| Where are you? | Quick reply with four chips; a tap scrolls to the section and is remembered (localStorage, wrapped in try/catch) | Pick one | – |
| S1 watch | Money journey: your bank → fund house via the exchange → units in your PAN folio with CAMS/KFintech → back only to your verified bank. Reel strip (9:16 posters, 82% wide, play on tap, no autoplay; placeholders until videos exist). "1.6 crore women in India already invest in mutual funds" (AMFI) | Start my KYC / Remind me | Now you know exactly where your money goes. |
| S2 check | The check; report header "Here's what you found"; "Sample data for this prototype" | See my funds (OTP) | Now you can explain your own funds, line by line. |
| S3 talk | MF vs PMS vs AIF swipe cards (sample figures, labelled); sample advisor card with photo slot, role, languages and "Prefer a woman advisor" (recorded, never promised) | Book a call | You know what you need. Now pick who does the work. |
| S4 private | "When women enter wealth offices, advisors often address their husbands, brothers or fathers. Your brief comes directly to you." | Request a private call | Your money, your brief, your decision. |

**Bottom bar (phones):** Ask | the chosen section's action (Start my KYC / See my funds / Book a call / Request a private call; default See my funds) | Share with someone you trust. Shown only after the hero's main button scrolls out of view; steps aside inside forms.

**Ask sheet:** Type / Voice note (recorded in the browser, not sent in the prototype) / Call me with time slots; FAQs incl. joint bank account and nominee, flagged "sample answers, pending compliance review".

**Share sheet:** "She checked this herself" plus four approver answers, incl. "Can anyone else withdraw or redirect her savings? No, only to the verified bank in her name." Native share, with WhatsApp and copy as fallbacks.

**Language and display:** English, Hinglish, हिंदी, मराठी (cookie remembers an explicit choice); on a first visit with an English device and no saved choice, a one-time prompt "हिंदी में पढ़ना पसंद करेंगी?". Theme Light / Dark / Auto, applied before paint.

**Rules kept:** registration numbers stay placeholders ("ARN-XXXXXX (sample)"); no "switch to direct" pitch anywhere; tap states on every tappable element; peek-ahead on carousels; primary actions in the thumb zone.

### 5.11 Community (prototype with sample posts)

**What:** a feed where women at every stage and SEBI-registered experts talk to each other. Open to everyone, PL client or not.

**Why:** trust for S1 and S2. Seeing women like her (Rekha who just did KYC, Meghna who found overlapping funds) makes the first step feel normal. A regulated expert standing behind the answer makes it safe. Pattern borrowed from investing apps' social tabs, but built for questions and learning, not trade calls.

**In the prototype (`app/components/Community.tsx`, copy in `app/lib/community.ts`):**
- An ask box at the top. Her question appears in the Women like you tab, marked "an expert checks the replies, usually within a day".
- **Experts tab:** a member's question (who asked, her stage), answered by a SEBI-registered adviser with a SEBI RIA badge. Follow, Helpful, reply count.
- **Women like you tab:** members' posts tagged with stage and city. The top reply shows, and an expert's reply carries "Checked by a SEBI-registered expert".
- Rules line: no selling, no tips, no personal details; every expert's registration can be checked on sebi.gov.in.
- Share sits at the bottom ("send Sakhi Sampatti to someone you trust").
- All posts, names and counts are sample content, labelled as such. Nothing is saved or sent.

**Deliberately left out:** trade calls, P&L cards, stock tips. They suit a trader's feed but would break the "no tips" promise and scare S1.

**To build for real:** sign-in to post; moderation queue (who, how fast); expert onboarding with registration number shown and checked; keeping expert answers general so they are not personal advice under SEBI rules; whether women-only posting; whether checked answers feed the Ask assistant.

**Navigation after this change:**
- Phones: bottom bar Home · My path · Ask (mic) · Community. The home mic button is hidden because the bar's mic does the same job; Ask from the bar opens the voice view.
- Laptop: no bottom bar. Nav: Sign in · Ask · Community · language. The home "Just Speak" button stays, as the laptop's only mic entry on the page.

## 6. Experience principles (from the reasoning doc)

Speak to her, never down; her language, spoken style; value before any ask; trust as proof she can check, not scale; design for the approver; rehearse the bank step; nothing to download; honest about regular plans; never knock a competitor.

## 7. Design system

Built with the **Hallmark** skill (`.claude/skills/hallmark`) for its floor rules and browser lint. v0.1 used the Specimen theme (oat paper, hairline Bodoni); review found it read as a private bank, served S4 rather than S2, thinned out on cheap Android screens, had no Devanagari, and is a common generated look. v0.2 keeps the structure and changes the warmth:

- **Type:** Martel (a sturdy serif) for heads and Mukta (a humanist sans) for text. Both are drawn for Latin and Devanagari together, so Hindi keeps the same voice; Google serves each script as its own file, so Devanagari downloads only when shown. Two families, weights 400, 600 and 800.
- **Colour:** warm white paper, a deep aubergine ink, one marigold field (hero, selected door, sample chip), round pills for controls, 18px cards.
- **Human element:** her own unanswered questions in the hero, then the check's sample answer.
- **Floor:** tokens for every colour and font, visible focus, reduced-motion fallbacks, no invented numbers, about 80 words a screen.
- Lint: `node .claude/skills/hallmark/scripts/sloplint.mjs app --render --url http://localhost:3000`.
- Audit: OJO `app-ui-ux-best-practices` (`.claude/skills/`), using only `references/design-audit.md`, `component-recipe.md` and `motion-system.md`, mobile first at 375px, plus three checks: thumb zone, peek-ahead scrollers, active tap states.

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

1. ~~Product name~~ Decided: Sakhi Sampatti. Trademark and domain checks still to do.
2. Which regional languages after Hindi, from actual usage (candidates: Marathi, Gujarati, Bengali, Tamil, Telugu, Kannada, Malayalam, Odia).
3. Lead with the honest cost of regular plans, or stay quiet? Current position: be honest, in rupees.
4. PL's registration numbers (SEBI PMS, AMFI ARN) for the proof block: needed from PL.
5. "Women like her" (short videos and voice notes in her language) is left out of the prototype on purpose: it needs real women and real recordings, not stand-ins. When should it come in, and who records them?
7. Can PL let an S3 client choose a woman advisor? Confirm before the page offers it.
8. S1's "three short reels" need real recordings; until then door 1 goes straight to KYC or a reminder.
6. In-app browsers: confirm share, `wa.me` and OTP autofill inside WhatsApp and Instagram, where most referred visits will open.

## 12. Milestones

| # | Milestone | Contents |
| --- | --- | --- |
| M0 | Skeleton (this commit) | PRD, Next.js app, Hallmark theme, hero and nav |
| M1 | P0 complete | Portfolio check, doors, proof, approver, footer, reasoning layer, Hindi |
| M2 | P1 complete | Cost block, help that stays, source-aware greeting, lint clean, Vercel preview |
| M3 | Interview-ready | Six-slide deck alongside, demo script, mobile pass on a low-end Android |
