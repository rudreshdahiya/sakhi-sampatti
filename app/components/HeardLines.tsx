import type { Copy } from "@/app/lib/copy";

/**
 * The signature: four things women hear about money, one per path, each struck through in turn,
 * then the answer. Every woman on the page should recognise at least one. CSS only: the strike
 * plays once on load, and under reduced motion the lines simply show already struck.
 */
export default function HeardLines({ t }: { t: Copy["v3"]["heard"] }) {
  return (
    <figure className="heard" aria-label={t.label}>
      <figcaption className="heard__label">{t.label}</figcaption>
      <ul className="heard__lines">
        {t.lines.map(([line, when], i) => (
          <li key={line} className="heard__line" style={{ "--i": i } as React.CSSProperties}>
            <s className="heard__quote">“{line}”</s>
            <span className="heard__when">{when}</span>
          </li>
        ))}
      </ul>
      <p className="heard__answer" style={{ "--i": t.lines.length } as React.CSSProperties}>{t.answer}</p>
    </figure>
  );
}
