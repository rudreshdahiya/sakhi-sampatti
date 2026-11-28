"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import type { Copy } from "@/app/lib/copy";

gsap.registerPlugin(useGSAP);

/**
 * The hero's one moment of motion: her message, "typing…", the friend's tired (kind, not villainous)
 * reply, then Sakhi's answer. About two seconds, once. Under reduced motion it shows the finished chat.
 * Chat-like, not a WhatsApp copy: our own colours, no ticks, no phone frame.
 */
export default function HeroChat({ t }: { t: Copy["hero"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const step = (s: string) => `[data-step="${s}"]`;
        gsap.set("[data-step]", { autoAlpha: 0, y: 8 });
        gsap
          .timeline({ defaults: { duration: 0.35, ease: "power3.out" } })
          .to(step("her"), { autoAlpha: 1, y: 0 }, 0.15)
          .to("[data-typing]", { autoAlpha: 1, duration: 0.2 }, 0.55)
          .to("[data-typing]", { autoAlpha: 0, duration: 0.15 }, 1.15)
          .to(step("him"), { autoAlpha: 1, y: 0 }, 1.2)
          .to(step("answer"), { autoAlpha: 1, y: 0 }, 1.9);
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-step]", { autoAlpha: 1, y: 0 });
      });
    },
    { scope: root },
  );

  return (
    <figure className="chat" ref={root} aria-label={t.chatAlt}>
      <div className="chat__thread">
        <p className="chat__who">
          {t.chatWho} <span className="chat__typing" data-typing aria-hidden="true">{t.typing}</span>
        </p>
        <p className="bubble bubble--me" data-step="her">{t.her}</p>
        <p className="bubble bubble--them" data-step="him">{t.him}</p>
      </div>
      <div className="chat__answer" data-step="answer">
        <p className="chat__who chat__who--sakhi">{t.answerWho}</p>
        <p className="bubble bubble--sakhi">{t.answer}</p>
        <a className="textlink" href="#check" data-event="hero-preview">{t.answerLink}</a>
      </div>
    </figure>
  );
}
