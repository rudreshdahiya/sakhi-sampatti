# Sakhi Sampatti: women's investing homepage (prototype)

A prototype of one web homepage where women across India check the investments they already hold, then take one small, consented next step. The product reasoning is in [docs/PRD.md](docs/PRD.md).

Sample data only. Nothing is fetched from a registrar, and nothing is stored or sent.

## Run it

```bash
npm install
npm run dev
# open http://localhost:3000
```

| Try | How |
| --- | --- |
| Portfolio check | Any PAN in the right format (e.g. `ABCDE1234F`), any mobile starting 6 to 9, OTP `123456` |
| Healthy portfolio branch | A PAN ending in `H`, e.g. `ABCDE1234H` |
| Languages | `/?lang=hi`, `/?lang=hg` (Hinglish), `/?lang=mr` (Marathi), or the menu (☰) top right; a choice is remembered |
| Theme | Light / Dark / Auto in the same menu |
| Quick reply | "Where are you with your money?" chips scroll to a section; the bottom bar then offers that section's action |
| Ask and Share | The bottom bar on a phone, or the nav on desktop |
| Reasoning (the space test) on each block | `/?why=1`, or "Show the reasoning" in the nav. Send this link to an interviewer |
| Goal line in the report | Pick a goal in the optional "What are you saving for most?" field |

## Structure

```
app/
  page.tsx               the homepage (server component; language, source and reasoning from the URL)
  layout.tsx             fonts (Martel, Mukta: Latin and Devanagari)
  page.css               page styles; tokens.css and base.css come from the Hallmark scaffold
  lib/copy.ts            every visible string in English, Hinglish, Hindi and Marathi, plus the reasoning notes
  lib/events.ts          small event bus and saved choices (section, theme, language)
  lib/sample.ts          sample portfolios and demo OTP helpers
  components/            HeroChat (GSAP), QuickReply, ReelStrip + CompareCards (Embla), PortfolioCheck,
                         SectionActions, CallbackForm, SheetHost (Ask, Share), StickyBar, Prefs (language, theme)
  api/check/start        validates PAN, mobile and consent; returns a demo OTP
  api/check/verify       checks the OTP; returns a sample report
  api/callback           validates a callback or reminder request; stores nothing
  api/ask                accepts a typed question or voice-note flag; stores nothing
docs/PRD.md              product requirements
.claude/skills/hallmark  the Hallmark design skill used for the visual system
```

## Design

Martel (heads) and Mukta (text), both drawn for Latin and Devanagari; warm paper, aubergine ink, one marigold field. Built and linted with [Hallmark](https://github.com/Nutlope/hallmark); v0.1 used its Specimen theme, replaced after review because it read as a private bank. Audited mobile first with OJO's `app-ui-ux-best-practices` references (in `.claude/skills/`). Motion: GSAP (`useGSAP` only) for the one hero chat sequence; Embla for the MF / PMS / AIF comparison cards. Lint the page against Hallmark's gates with the dev server running:

```bash
npm i -g puppeteer-core   # once, for the browser checks
node .claude/skills/hallmark/scripts/sloplint.mjs app --genre editorial --render --url http://localhost:3000/
```

## Before it is real

- PL's SEBI registration number and AMFI ARN replace the two dashed slots in section 3.
- Hindi copy needs a native speaker's review, especially risk, cost and debits.
- Holdings fetch, OTP, WhatsApp and callbacks need real providers and consent records (PRD § 8).
