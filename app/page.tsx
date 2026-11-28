import type { Metadata } from "next";
import { headers } from "next/headers";
import { copy, fmt, pickLang, reasoning, spaceTestLabels, type Lang } from "@/app/lib/copy";
import { sampleReport } from "@/app/lib/sample";
import PortfolioCheck from "@/app/components/PortfolioCheck";
import Doors from "@/app/components/Doors";
import CallbackForm from "@/app/components/CallbackForm";
import ShareButton from "@/app/components/ShareButton";
import StickyBar from "@/app/components/StickyBar";

// Language, source and the reasoning toggle all come from the request, so the route renders per request.
export const instant = false;

type Search = { [key: string]: string | string[] | undefined };
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);

export async function generateMetadata({ searchParams }: PageProps<"/">): Promise<Metadata> {
  const sp = (await searchParams) as Search;
  const lang = pickLang(one(sp.lang), (await headers()).get("accept-language"));
  return { title: copy[lang].meta.title, description: copy[lang].meta.description };
}

export default async function Home({ searchParams }: PageProps<"/">) {
  const sp = (await searchParams) as Search;
  const h = await headers();
  const lang: Lang = pickLang(one(sp.lang), h.get("accept-language"));
  const t = copy[lang];
  const why = one(sp.why) === "1";
  // A referrer's name shows only when the share flow set it with her consent (PRD § 5.4).
  const by = one(sp.from) === "friend" ? one(sp.by)?.replace(/[^\p{L}\s.'-]/gu, "").slice(0, 40) : undefined;
  const origin = `${h.get("x-forwarded-proto") ?? "http"}://${h.get("host") ?? "localhost:3000"}`;
  const shareUrl = `${origin}/${lang === "hi" ? "?lang=hi" : ""}`;
  const sample = sampleReport("ABCDE1234F", lang);

  const href = (next: Partial<Record<"lang" | "why", string | null>>) => {
    const p = new URLSearchParams();
    const merged = { lang: one(sp.lang) ?? null, why: why ? "1" : null, from: one(sp.from) ?? null, by: one(sp.by) ?? null, ...next };
    for (const [k, v] of Object.entries(merged)) if (v) p.set(k, v);
    const s = p.toString();
    return s ? `/?${s}` : "/";
  };

  return (
    <div lang={lang} className={why ? "page page--why" : "page"}>
      <a className="skip" href="#main">Skip to content</a>

      <header className="nav">
        <div className="container nav__inner">
          <a className="wordmark" href={href({})} aria-label={t.nav.home}>Sakhi</a>
          <nav className="nav__links" aria-label="Site">
            <div className="lang" role="group" aria-label={t.nav.language}>
              <a href={href({ lang: "en" })} aria-current={lang === "en" ? "true" : undefined} lang="en" aria-label="English">
                <span className="long">English</span><span className="short" aria-hidden="true">EN</span>
              </a>
              <a href={href({ lang: "hi" })} aria-current={lang === "hi" ? "true" : undefined} lang="hi" aria-label="हिन्दी">
                <span className="long">हिन्दी</span><span className="short" aria-hidden="true">हि</span>
              </a>
            </div>
            <a className="why-toggle" href={href({ why: why ? null : "1" })} data-on={why ? "true" : undefined} data-event="why-toggle">
              <span className="long">{why ? t.nav.whyOff : t.nav.whyOn}</span>
              <span className="short" aria-hidden="true">{t.nav.whyShort}</span>
            </a>
            <a className="btn btn--quiet btn--nav" href="#help" data-event="nav-talk">{t.nav.talk}</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-head">
          <div className="container hero__inner">
            <div className="hero__text">
              <h1 id="hero-head">{t.hero.head}</h1>
              <p className="lead hero__lead">{by ? `${fmt(t.hero.sentBy, by)} ` : ""}{t.hero.lead}</p>
              <div className="hero__actions">
                <a className="btn btn--primary" href="#check" data-event="hero-check">{t.hero.primary}</a>
                <a className="btn btn--quiet" href="#doors" data-event="hero-doors">{t.hero.secondary}</a>
              </div>
              <p className="hero__terms">{t.hero.terms}</p>
            </div>

            <figure className="chat" aria-label={t.hero.chatAlt}>
              <div className="chat__thread">
                <p className="chat__who">{t.hero.chatWho}</p>
                {t.hero.chat.map((m) => (
                  <p className="bubble bubble--me" key={m.text}>
                    {m.text} <time className="bubble__when">{m.when}</time>
                  </p>
                ))}
                <p className="chat__seen">{t.hero.seen}</p>
              </div>
              <div className="chat__answer">
                <p className="chat__who chat__who--sakhi">{t.hero.answerWho}</p>
                <p className="bubble bubble--sakhi">{t.hero.answer}</p>
                <a className="textlink" href="#check" data-event="hero-preview">{t.hero.answerLink}</a>
              </div>
            </figure>
          </div>
          <div className="container"><Why on={why} k="hero" /></div>
        </section>

        <section className="stage stage--check" id="check" aria-labelledby="check-head">
          <div className="container">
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
          </div>
        </section>

        <section className="stage stage--doors" id="doors" aria-labelledby="doors-head">
          <div className="container">
            <h2 id="doors-head">{t.doors.head}</h2>
            <Why on={why} k="doors" />
            <Doors t={t.doors} help={t.help} check={t.check} lang={lang} shareUrl={shareUrl} sample={sample} />
          </div>
        </section>

        <section className="stage stage--trust" id="trust" aria-labelledby="trust-head">
          <div className="container trust">
            <div className="trust__head">
              <h2 id="trust-head">{t.trust.head}</h2>
              <ShareButton label={t.trust.share} text={t.trust.shareText} url={shareUrl} copied={t.trust.copied} />
            </div>
            <dl className="rows">
              {t.trust.rows.map((r) => (
                <div key={r.q}>
                  <dt>{r.q}</dt>
                  <dd>
                    {r.a}
                    {"slot" in r && r.slot ? <> <span className="fill" data-fill={r.q}>{r.slot}</span></> : null}
                    {"href" in r && r.href ? <> <a className="textlink" href={r.href} target="_blank" rel="noopener">{r.link}</a></> : null}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="trust__why"><Why on={why} k="trust" /></div>
          </div>
        </section>

        <section className="stage stage--help" id="help" aria-labelledby="help-head">
          <div className="container help">
            <div className="help__head">
              <h2 id="help-head">{t.help.head}</h2>
              <p className="lead">{t.help.lead}</p>
              <a className="help__close textlink" href="#sheet-closed">{t.help.close}</a>
            </div>
            <CallbackForm t={t.help} />
            <div className="help__why"><Why on={why} k="help" /></div>
          </div>
        </section>
      </main>

      <footer className="colophon">
        <div className="container colophon__inner">
          <p className="wordmark wordmark--foot">Sakhi</p>
          <p>{t.footer.about}</p>
          <p className="colophon__risk">{t.footer.risk}</p>
          <p className="colophon__sources">
            {t.footer.sources}:{" "}
            <a href="https://www.amfiindia.com/uploads/AMFI_Factbook2026_14b34a6447.pdf">AMFI-CRISIL Factbook 2026</a>,{" "}
            <a href="https://www.sebi.gov.in/sebi_data/commondocs/jan-2026/Investor%20Survey%202025%20Main%20Report.pdf">SEBI Investor Survey 2025</a>,{" "}
            <a href="https://www.dbs.com/women-and-finance/assets/images/pdf/DBS%20Bank%20India-CRISIL_Women%20and%20Finance%20report.pdf">DBS-CRISIL Women and Finance</a>,{" "}
            <a href="https://www.livemint.com/money/personal-finance/mutual-fund-returns-fall-sip-exits-rise-study-explains-why-regular-plan-investors-hold-on-longer-than-direct-ones-11795674358082.html">Mint, Nov 2026</a>.
          </p>
        </div>
      </footer>

      <StickyBar t={t.bar} shareUrl={shareUrl} shareText={t.trust.shareText} />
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
