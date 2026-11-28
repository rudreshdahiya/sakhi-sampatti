import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { LANGS, copy, isDeva, pickLang, reasoning, spaceTestLabels, type Lang } from "@/app/lib/copy";
import { sampleReport } from "@/app/lib/sample";
import HeroChat from "@/app/components/HeroChat";
import QuickReply from "@/app/components/QuickReply";
import ReelStrip from "@/app/components/ReelStrip";
import PortfolioCheck from "@/app/components/PortfolioCheck";
import CompareCards from "@/app/components/CompareCards";
import CallbackForm from "@/app/components/CallbackForm";
import { AdvisorCard, KycActions, SheetButton } from "@/app/components/SectionActions";
import SheetHost from "@/app/components/SheetHost";
import StickyBar from "@/app/components/StickyBar";
import { LangPrompt, ThemeSwitch } from "@/app/components/Prefs";

// Language, source, saved choices and the reasoning toggle all come from the request.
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
  const why = one(sp.why) === "1";
  const htmlLang = LANGS.find((l) => l.code === lang)!.htmlLang;
  const origin = `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host") ?? "localhost:3000"}`;
  const shareUrl = `${origin}/${lang === "en" ? "" : `?lang=${lang}`}`;
  const sample = sampleReport("ABCDE1234F", lang);

  const href = (next: Partial<Record<"lang" | "why", string | null>>) => {
    const p = new URLSearchParams();
    const merged = { lang: one(sp.lang) ?? null, why: why ? "1" : null, ...next };
    for (const [k, v] of Object.entries(merged)) if (v) p.set(k, v);
    const s = p.toString();
    return s ? `/?${s}` : "/";
  };

  return (
    <div lang={htmlLang} className={`page${why ? " page--why" : ""}${isDeva(lang) ? " deva" : ""}`}>
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav">
        <div className="container nav__inner">
          <a className="wordmark" href={href({})} aria-label={t.nav.home}>{WORDMARK[lang]}</a>
          <div className="nav__links">
            <SheetButton name="ask" className="btn btn--quiet btn--nav nav__desk">{t.nav.ask}</SheetButton>
            <SheetButton name="share" className="btn btn--quiet btn--nav nav__desk">{t.nav.share}</SheetButton>
            <a className="why-toggle" href={href({ why: why ? null : "1" })} data-on={why ? "true" : undefined} data-event="why-toggle">
              <span className="long">{why ? t.nav.whyOff : t.nav.whyOn}</span>
              <span className="short" aria-hidden="true">{t.nav.whyShort}</span>
            </a>
            <details className="settings">
              <summary className="settings__btn" aria-label={t.nav.settings}>
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg>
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
              </div>
            </details>
          </div>
        </div>
      </header>

      <LangPrompt lang={lang} explicit={one(sp.lang) !== undefined} />

      <main id="main">
        <section className="hero" aria-labelledby="hero-head">
          <div className="container hero__inner">
            <h1 id="hero-head" className="hero__head">{t.hero.head}</h1>
            <HeroChat t={t.hero} />
            <p className="hero__line">{t.hero.line}</p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#check" data-event="hero-check">{t.hero.primary}</a>
              <a className="btn btn--quiet" href="#where" data-event="hero-where">{t.hero.secondary}</a>
            </div>
            <p className="hero__terms">{t.hero.terms}</p>
          </div>
          <div className="container"><Why on={why} k="hero" /></div>
        </section>

        <section className="where" id="where" aria-label={t.quick.q}>
          <div className="container">
            <QuickReply t={t.quick} />
            <Why on={why} k="quick" />
          </div>
        </section>

        <section className="stage" id="watch" aria-labelledby="watch-head">
          <div className="container stage__inner">
            <h2 id="watch-head">{t.s1.head}</h2>
            <Why on={why} k="watch" />
            <div className="stage__body stage__body--split">
              <div>
                <p className="journey__label">{t.s1.journeyLabel}</p>
                <ol className="journey">
                  {t.s1.journey.map(([title, body]) => (
                    <li key={title}><b>{title}</b><span>{body}</span></li>
                  ))}
                </ol>
              </div>
              <div className="stage__side">
                <ReelStrip t={t.s1} />
                <p className="proof"><b>{t.s1.proof}</b> <small>{t.s1.proofSource}</small></p>
                <KycActions t={t.s1} />
              </div>
            </div>
            <p className="result">{t.s1.end}</p>
          </div>
        </section>

        <section className="stage stage--check" id="check" aria-labelledby="check-head">
          <div className="container stage__inner">
            <h2 id="check-head">{t.check.head}</h2>
            <Why on={why} k="check" />
            <div className="checkgrid">
              <div className="checkgrid__widget">
                <PortfolioCheck t={t.check} lang={lang} shareUrl={shareUrl} sample={sample} />
              </div>
              <ol className="checkgrid__steps">
                {t.check.panels.map((p) => (
                  <li key={p.title}>
                    <h3>{p.title}</h3>
                    <p>{p.body}</p>
                  </li>
                ))}
              </ol>
            </div>
            <p className="result">{t.check.end}</p>
          </div>
        </section>

        <section className="stage" id="talk" aria-labelledby="talk-head">
          <div className="container stage__inner">
            <h2 id="talk-head">{t.s3.head}</h2>
            <Why on={why} k="talk" />
            <CompareCards t={t.s3.compare} start={1} />
            <AdvisorCard t={t.s3.advisor} book={t.s3.book} />
            <p className="result">{t.s3.end}</p>
          </div>
        </section>

        <section className="stage stage--private" id="private" aria-labelledby="private-head">
          <div className="container stage__inner">
            <h2 id="private-head">{t.s4.head}</h2>
            <Why on={why} k="private" />
            <div className="stage__body stage__body--split">
              <p className="lead private__body">{t.s4.body}</p>
              <CallbackForm t={t.form} kind="private" />
            </div>
            <p className="result">{t.s4.end}</p>
          </div>
        </section>
      </main>

      <footer className="colophon">
        <div className="container colophon__inner">
          <p className="wordmark wordmark--foot">{WORDMARK[lang]}</p>
          <p>{t.footer.about}</p>
          <p className="colophon__regs">
            {t.footer.regs[0]}
            <br />
            {t.footer.regs[1]}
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

      <SheetHost ask={t.ask} share={t.share} form={t.form} shareUrl={shareUrl} />
      <StickyBar t={t.bar} />
    </div>
  );
}

/** The space test for a block, shown with ?why=1: five answers to "why does this deserve its space?" */
function Why({ on, k }: { on: boolean; k: keyof typeof reasoning }) {
  if (!on) return null;
  const r = reasoning[k];
  return (
    <aside className="why" lang="en" aria-label="Reasoning for this block">
      <dl className="why__grid">
        {spaceTestLabels.map(([key, label]) => (
          <div key={key}>
            <dt>{label}</dt>
            <dd>{r[key]}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
