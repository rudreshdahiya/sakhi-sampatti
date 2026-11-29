import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { LANGS, copy, isDeva, pickLang, type Lang } from "@/app/lib/copy";
import { sampleReport } from "@/app/lib/sample";
import HeardLines from "@/app/components/HeardLines";
import VoiceButton from "@/app/components/VoiceButton";
import Coach, { CoachReplay } from "@/app/components/Coach";
import { COMMUNITY } from "@/app/lib/community";
import AdvisorMatch from "@/app/components/AdvisorMatch";
import PrivateDoors from "@/app/components/PrivateDoors";
import QuickReply, { PathBar } from "@/app/components/QuickReply";
import ReelStrip from "@/app/components/ReelStrip";
import PortfolioCheck from "@/app/components/PortfolioCheck";
import CompareCards from "@/app/components/CompareCards";
import { KycActions, SheetButton } from "@/app/components/SectionActions";
import SheetHost from "@/app/components/SheetHost";
import TabBar from "@/app/components/StickyBar";
import { LangPrompt, ThemeSwitch } from "@/app/components/Prefs";

// Language, source and saved choices come from the request.
export const instant = false;

type Search = { [key: string]: string | string[] | undefined };
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

async function resolveLang(sp: Search) {
  const saved = (await cookies()).get("sakhi-lang")?.value;
  return pickLang(one(sp.lang), saved, (await headers()).get("accept-language"));
}

export async function generateMetadata({ searchParams }: PageProps<"/">): Promise<Metadata> {
  const lang = await resolveLang((await searchParams) as Search);
  return { title: copy[lang].meta.title, description: copy[lang].meta.description };
}

const WORDMARK: Record<Lang, string> = { en: "Sakhi Sampatti", hg: "Sakhi Sampatti", hi: "सखी संपत्ति", mr: "सखी संपत्ती" };

export default async function Home({ searchParams }: PageProps<"/">) {
  const sp = (await searchParams) as Search;
  const h = await headers();
  const lang: Lang = await resolveLang(sp);
  const t = copy[lang];
  const htmlLang = LANGS.find((l) => l.code === lang)!.htmlLang;
  const origin = `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host") ?? "localhost:3000"}`;
  const shareUrl = `${origin}/${lang === "en" ? "" : `?lang=${lang}`}`;
  const sample = sampleReport("ABCDE1234F", lang);

  const href = (next: Partial<Record<"lang", string | null>>) => {
    const p = new URLSearchParams();
    const merged = { lang: one(sp.lang) ?? null, ...next };
    for (const [k, v] of Object.entries(merged)) if (v) p.set(k, v);
    const s = p.toString();
    return s ? `/?${s}` : "/";
  };

  return (
    <div lang={htmlLang} className={`page${isDeva(lang) ? " deva" : ""}`}>
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav">
        <div className="container nav__inner">
          <a className="wordmark" href={href({})} aria-label={t.nav.home}>{WORDMARK[lang]}</a>
          <div className="nav__links">
            <a className="nav__signin" href="#signin" data-event="nav-signin" aria-label={t.v3.signin}>
              <span className="nav__desk">{t.v3.signin}</span>
              <span className="nav__phone" aria-hidden="true">{t.v3.signinShort}</span>
            </a>
            <SheetButton name="ask" className="btn btn--quiet btn--nav nav__desk">{t.nav.ask}</SheetButton>
            <SheetButton name="community" className="btn btn--quiet btn--nav nav__desk">{COMMUNITY[lang].tab}</SheetButton>
            <details className="settings">
              <summary className="settings__btn" aria-label={`${t.nav.language}: ${LANGS.find((l) => l.code === lang)!.label}. ${t.nav.settings}`}>
                <span className="settings__lang" lang={htmlLang}>{LANGS.find((l) => l.code === lang)!.label}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
              </summary>
              <div className="settings__panel">
                <div className="settings__group" role="group" aria-label={t.nav.language}>
                  <p className="settings__legend">{t.nav.language}</p>
                  <div className="settings__langs">
                    {LANGS.map((l) => (
                      <a key={l.code} href={href({ lang: l.code })} lang={l.htmlLang} aria-current={lang === l.code ? "true" : undefined}>{l.label}</a>
                    ))}
                  </div>
                </div>
                <ThemeSwitch t={t.nav} />
                <CoachReplay lang={lang} />
              </div>
            </details>
          </div>
        </div>
      </header>

      <LangPrompt lang={lang} explicit={one(sp.lang) !== undefined} />

      <main id="main">
        {/* Home: the story, then her choice. Folds away once she picks a path. */}
        <section className="hero" aria-labelledby="hero-head">
          <div className="container hero__inner">
            <div className="hero__copy">
              <h1 id="hero-head" className="hero__head">{t.hero.head.split(/(?<=[.।])\s+/).map((part) => <span key={part} className="hero__headline">{part}</span>)}</h1>
              <p className="hero__line">{t.hero.line}</p>
              <VoiceButton label={t.v3.voice.cta} sub={t.v3.voice.tapToSpeak} />
            </div>
            <HeardLines t={t.v3.heard} />
            <div className="hero__pick" id="where">
              <QuickReply t={t.quick} />
            </div>
          </div>
        </section>

        <PathBar t={t.quick} />

        <section className="stage" id="watch" aria-labelledby="watch-head">
          <div className="container stage__inner">
            <div className="stage__head">
              <h2 id="watch-head">{t.s1.head}</h2>
              <p className="lead stage__problem">{t.v3.s1.problem}</p>
            </div>
            <div className="stage__body stage__body--split">
              <ReelStrip t={t.s1} />
              <div className="stage__side">
                <KycActions t={t.s1} />
                <SheetButton name="ask" className="btn btn--quiet stage__ask">{t.v3.s1.ask}</SheetButton>
                <details className="more">
                  <summary>{t.v3.s1.money}</summary>
                  <ol className="journey">
                    {t.s1.journey.map(([title, body]) => (
                      <li key={title}><b>{title}</b><span>{body}</span></li>
                    ))}
                  </ol>
                </details>
                <p className="proof">{t.s1.proof} <small>{t.s1.proofSource}</small></p>
              </div>
            </div>
          </div>
        </section>

        <section className="stage stage--check" id="check" aria-labelledby="check-head">
          <div className="container stage__inner">
            <div className="stage__head">
              <h2 id="check-head">{t.check.head}</h2>
              <p className="lead stage__problem">{t.v3.s2.problem}</p>
            </div>
            <div className="checkgrid">
              <div className="checkgrid__widget">
                <PortfolioCheck t={t.check} lang={lang} shareUrl={shareUrl} sample={sample} />
              </div>
              <ol className="checkgrid__steps">
                {t.check.panels.map((p) => (
                  <li key={p.title}><b>{p.title}</b><p>{p.body}</p></li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="stage" id="talk" aria-labelledby="talk-head">
          <div className="container stage__inner">
            <div className="stage__head">
              <h2 id="talk-head">{t.s3.head}</h2>
              <p className="lead stage__problem">{t.v3.s3.problem}</p>
            </div>
            <div className="talkgrid">
              <AdvisorMatch t={t.v3.s3} />
              <details className="more more--card">
                <summary>{t.v3.s3.compare}</summary>
                <CompareCards t={t.s3.compare} start={1} />
              </details>
            </div>
          </div>
        </section>

        <section className="stage stage--private" id="private" aria-labelledby="private-head">
          <div className="container stage__inner">
            <div className="stage__head">
              <h2 id="private-head">{t.s4.head}</h2>
              <p className="lead stage__problem">{t.v3.s4.problem}</p>
            </div>
            <PrivateDoors t={t.v3.s4} />
            <ul className="promises">
              {t.s4.promises.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        </section>
      </main>

      <footer className="colophon">
        <div className="container colophon__inner">
          <p className="wordmark wordmark--foot">{WORDMARK[lang]}</p>
          <p>{t.footer.about}</p>
          <p className="colophon__regs">
            {t.footer.regs.map((r, i) => (
              <span key={r}>{i > 0 && <br />}{r}</span>
            ))}
          </p>
          <p className="colophon__risk">{t.footer.risk}</p>
          <p className="colophon__sources">
            {t.footer.sources}:{" "}
            <a href="https://www.amfiindia.com/uploads/AMFI_Factbook2026_14b34a6447.pdf">AMFI-CRISIL Factbook 2026</a>,{" "}
            <a href="https://www.sebi.gov.in/sebi_data/commondocs/jan-2026/Investor%20Survey%202025%20Main%20Report.pdf">SEBI Investor Survey 2025</a>,{" "}
            <a href="https://www.dbs.com/women-and-finance/assets/images/pdf/DBS%20Bank%20India-CRISIL_Women%20and%20Finance%20report.pdf">DBS-CRISIL Women and Finance</a>.
          </p>
        </div>
      </footer>

      <SheetHost ask={t.ask} share={t.share} form={t.form} quick={t.quick} v3={t.v3} shareUrl={shareUrl} lang={lang} />
      <TabBar t={t.bar} v={t.v3.bar} community={COMMUNITY[lang].tab} />
      <Coach lang={lang} />
    </div>
  );
}

