interface MarqueeStripProps {
  words: readonly string[];
}

/** Endless text band. The words are repeated twice so the CSS loop can slide by exactly half. Decorative. */
export function MarqueeStrip({ words }: MarqueeStripProps) {
  const track = (hidden: boolean) => (
    <ul className="cs-soon__marquee-set" aria-hidden={hidden || undefined}>
      {words.map((word, index) => (
        <li key={word} className={index % 2 === 0 ? "is-solid" : "is-outline"}>
          {word}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="cs-soon__marquee">
      <div className="cs-soon__marquee-track">
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}
