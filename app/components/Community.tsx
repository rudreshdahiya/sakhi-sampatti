"use client";

import { useId, useState } from "react";
import { fmt, type Lang } from "@/app/lib/copy";
import { COMMUNITY, type Post } from "@/app/lib/community";

const initials = (name: string) => name.split(" ").map((w) => [...w][0] ?? "").slice(0, 2).join("");

function Tick() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
      <circle cx="8" cy="8" r="8" fill="currentColor" />
      <path d="M4.5 8.2l2.3 2.3 4.7-4.9" fill="none" stroke="var(--color-paper)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** The Community sheet: experts answering women's questions, and women's own posts with expert-checked replies. */
export default function Community({ lang, onShare }: { lang: Lang; onShare: () => void }) {
  const c = COMMUNITY[lang];
  const [tab, setTab] = useState<0 | 1>(0);
  const [follows, setFollows] = useState<Set<string>>(new Set());
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [mine, setMine] = useState<Post[]>([]);
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState(false);
  const base = useId();

  const toggle = (set: Set<string>, key: string) => {
    const next = new Set(set);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    return next;
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setMine((m) => [{ id: `me${m.length}`, who: c.you, meta: c.youMeta, expert: false, text, helpful: 0, replies: 0 }, ...m]);
    setDraft("");
    setSent(true);
    setTab(1);
  };

  const feed = tab === 0 ? c.experts : [...mine, ...c.members];

  return (
    <div className="cmty">
      <p className="cmty__intro">{c.intro}</p>

      <form className="cmty__ask" onSubmit={submit}>
        <input
          className="cmty__input"
          aria-label={c.placeholder}
          value={draft}
          onChange={(e) => { setDraft(e.target.value); setSent(false); }}
          placeholder={c.placeholder}
          enterKeyHint="send"
          maxLength={280}
        />
        <button type="submit" className="btn cmty__post" disabled={!draft.trim()} data-event="community-post">{c.post}</button>
      </form>
      {sent && <p className="cmty__sent" role="status">{c.pending}</p>}

      <div className="cmty__tabs" role="tablist" aria-label={c.title}>
        {c.tabs.map((label, k) => (
          <button
            key={label}
            type="button"
            role="tab"
            id={`${base}-t${k}`}
            aria-selected={tab === k}
            aria-controls={`${base}-p`}
            className="cmty__tab"
            onClick={() => setTab(k as 0 | 1)}
            data-event={k === 0 ? "community-tab-experts" : "community-tab-members"}
          >
            {label}
          </button>
        ))}
      </div>

      <ul className="cmty__feed" role="tabpanel" id={`${base}-p`} aria-labelledby={`${base}-t${tab}`}>
        {feed.map((p) => {
          const on = liked.has(p.id);
          const pending = p.id.startsWith("me");
          return (
            <li key={p.id} className="cpost" data-expert={p.expert || undefined}>
              <div className="cpost__head">
                <span className="cpost__avatar" aria-hidden="true">{initials(p.who)}</span>
                <div className="cpost__who">
                  <p className="cpost__name">
                    {p.who}
                    {p.expert && <span className="cpost__sebi"><Tick />{c.sebi}</span>}
                  </p>
                  <p className="cpost__meta">{p.meta}</p>
                </div>
                {p.expert && (
                  <button
                    type="button"
                    className="cpost__follow"
                    aria-pressed={follows.has(p.who)}
                    onClick={() => setFollows((f) => toggle(f, p.who))}
                    data-event="community-follow"
                  >
                    {follows.has(p.who) ? c.following : c.follow}
                  </button>
                )}
              </div>

              {p.asked && (
                <blockquote className="cpost__q">
                  <p>{p.asked}</p>
                  <footer>{fmt(c.askedBy, p.askedBy ?? "")}</footer>
                </blockquote>
              )}
              <p className="cpost__text">{p.text}</p>

              {p.reply && (
                <div className="cpost__reply">
                  <p className="cpost__rname">
                    {p.reply.who}
                    {p.reply.expert && <span className="cpost__sebi"><Tick />{c.sebi}</span>}
                  </p>
                  <p className="cpost__rtext">{p.reply.text}</p>
                  {p.reply.expert && <p className="cpost__checked"><Tick />{c.checked}</p>}
                </div>
              )}

              {pending ? (
                <p className="cpost__pending">{c.pending}</p>
              ) : (
                <div className="cpost__bar">
                  <button
                    type="button"
                    className="cpost__help"
                    aria-pressed={on}
                    onClick={() => setLiked((l) => toggle(l, p.id))}
                    data-event="community-helpful"
                  >
                    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
                      <path d="M10 17s-6.5-3.9-6.5-8.6A3.6 3.6 0 0 1 10 6.3a3.6 3.6 0 0 1 6.5 2.1C16.5 13.1 10 17 10 17z" fill={on ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                    </svg>
                    {c.helpful} · {p.helpful + (on ? 1 : 0)}
                  </button>
                  <span className="cpost__replies">{fmt(c.repliesN, String(p.replies))}</span>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <p className="cmty__rules">{c.rules} {c.verify}</p>
      <button type="button" className="btn btn--quiet cmty__share" onClick={onShare} data-event="community-share">{c.share}</button>
      <p className="cmty__note">{c.sample}</p>
    </div>
  );
}
