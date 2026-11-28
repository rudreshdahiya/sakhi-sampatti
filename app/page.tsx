import type { Metadata } from "next";
import { headers } from "next/headers";
import { copy, fmt, pickLang, reasoning, type Lang } from "@/app/lib/copy";
import PortfolioCheck from "@/app/components/PortfolioCheck";
import Doors from "@/app/components/Doors";
import CallbackForm from "@/app/components/CallbackForm";
import ShareButton from "@/app/components/ShareButton";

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
              <a href={href({ lang: "en" })} aria-current={lang === "en" ? "true" : undefined} lang="en">English</a>
              <a href={href({ lang: "hi" })} aria-current={lang === "hi" ? "true" : undefined} lang="hi">हिन्दी</a>
            </div>
            <a className="nav__why" href={href({ why: why ? null : "1" })} lang={lang}>{why ? t.nav.whyOff : t.nav.whyOn}</a>
            <a className="btn btn--quiet btn--nav" href="#help" data-event="nav-talk">{t.nav.talk}</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-head">
          <div className="container hero__inner">
            <h1 id="hero-head">{t.hero.head}</h1>
            <p className="lead hero__lead">{by ? `${fmt(t.hero.sentBy, by)} ` : ""}{t.hero.lead}</p>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#check" data-event="hero-check">{t.hero.primary}</a>
              <a className="btn btn--quiet" href="#doors" data-event="hero-doors">{t.hero.secondary}</a>
            </div>
            <p className="hero__terms">{t.hero.terms}</p>
            <Why on={why} k="hero" />
          </div>
        </section>

        <section className="stage stage--check" id="check" aria-labelledby="check-head">
          <div className="container">
            <h2 id="check-head">{t.check.head}</h2>
            <Why on={why} k="check" />
            <div className="pinned">
              <div className="pinned__visual">
                <PortfolioCheck t={t.check} lang={lang} shareUrl={shareUrl} />
              </div>
              <ol className="pinned__panels">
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
            <Doors t={t.doors} help={t.help} />
          </div>
        </section>

        <section className="stage stage--proof" id="proof" aria-labelledby="proof-head">
          <div className="container">
            <div className="headblock headblock--split">
              <h2 id="proof-head">{t.proof.head}</h2>
              <p className="lead">{t.proof.lead}</p>
            </div>
            <Why on={why} k="proof" />
            <div className="proof">
              {t.proof.rows.map((r) => (
                <div className="proof__row" key={r.title}>
                  <h3>{r.title}</h3>
                  <p>
                    {r.body}{" "}
                    {"slot" in r && r.slot ? <span className="fill" data-fill={r.title}>{r.slot}</span> : null}
                  </p>
                  {"href" in r && r.href ? (
                    <a className="proof__link" href={r.href} target="_blank" rel="noopener">{r.link}</a>
                  ) : <span aria-hidden="true" />}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="stage stage--cost" id="cost" aria-labelledby="cost-head">
          <div className="container">
            <h2 id="cost-head">{t.cost.head}</h2>
            <p className="lead cost__lead">{t.cost.lead}</p>
            <Why on={why} k="cost" />
            <div className="cost">
              <p className="statement">{t.cost.statement}</p>
              <figure className="cost__figures">
                <div className="stats">
                  {t.cost.figures.map((f) => (
                    <div key={f.value}>
                      <b className="num">{f.value}</b>
                      <span>{f.label}</span>
                    </div>
                  ))}
                </div>
                <figcaption>{t.cost.source}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="stage stage--approver" id="approver" aria-labelledby="approver-head">
          <div className="container approver">
            <div className="approver__head">
              <h2 id="approver-head">{t.approver.head}</h2>
              <ShareButton label={t.approver.share} text={t.approver.shareText} url={shareUrl} copied={t.approver.copied} />
            </div>
            <dl className="rows">
              {t.approver.rows.map(([q, a]) => (
                <div key={q}><dt>{q}</dt><dd>{a}</dd></div>
              ))}
            </dl>
            <Why on={why} k="approver" />
          </div>
        </section>

        <section className="stage stage--help" id="help" aria-labelledby="help-head">
          <div className="container help">
            <div className="help__head">
              <h2 id="help-head">{t.help.head}</h2>
              <p className="lead">{t.help.lead}</p>
              <Why on={why} k="help" />
            </div>
            <CallbackForm t={t.help} />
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
    </div>
  );
}

/** The reasoning margin note, shown with ?why=1. */
function Why({ on, k }: { on: boolean; k: keyof typeof reasoning }) {
  if (!on) return null;
  return (
    <aside className="why" lang="en" aria-label="Reasoning">
      <p>{reasoning[k]}</p>
    </aside>
  );
}
