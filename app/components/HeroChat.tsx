"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import type { Copy } from "@/app/lib/copy";

gsap.registerPlugin(useGSAP);

/**
 * The hero's one moment of motion, told like a real chat, with WhatsApp-style day labels (Monday, Tuesday,
 * Today) so the delay is plain: she asks, asks again, he replies days later,
 * she has already figured it out, he asks "how??" and she leaves him on seen. Independence, played light;
 * he stays kind, because he is often the approver. Her messages are always the same colour, on the right.
 * About three seconds, once. Under reduced motion it shows the finished chat.
 * Chat-like, not a WhatsApp copy: our own colours, no ticks, no phone frame.
 */
export default function HeroChat({ t }: { t: Copy["hero"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set("[data-step]", { autoAlpha: 0, y: 8 });
        const tl = gsap.timeline({ defaults: { duration: 0.3, ease: "power3.out" } });
        let at = 0.15;
        t.chat.forEach(([from], i) => {
          if (from === "day") {
            tl.to(`[data-step="${i}"]`, { autoAlpha: 1, y: 0, duration: 0.2 }, at);
            at += 0.2;
            return;
          }
          if (from === "them") {
            tl.to("[data-typing]", { autoAlpha: 1, duration: 0.15 }, at).to("[data-typing]", { autoAlpha: 0, duration: 0.15 }, at + 0.45);
            at += 0.5;
          }
          tl.to(`[data-step="${i}"]`, { autoAlpha: 1, y: 0 }, at);
          at += 0.45;
        });
        tl.to('[data-step="seen"]', { autoAlpha: 1, y: 0 }, at + 0.2);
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
        {t.chat.map(([from, text, time], i) =>
          from === "day" ? (
            <p key={i} className="chat__day" data-step={i}>{text}</p>
          ) : (
            <p key={i} className={`bubble bubble--${from === "me" ? "me" : "them"}`} data-step={i}>
              <span className="bubble__text">{text}</span>
              <span className="bubble__time">{time}</span>
            </p>
          ),
        )}
        <p className="chat__seen" data-step="seen">{t.seen}</p>
      </div>
    </figure>
  );
}
