import { useEffect, useRef, useState } from "react";

function Parts({ parts, flow, label }) {
  return (
    <ol className={flow ? "parts flow" : "parts"} aria-label={label}>
      {parts.map((part) => (
        <li key={part.name}>
          <span className="part-name">{part.name}</span>
          <span className="part-detail">{part.detail}</span>
        </li>
      ))}
    </ol>
  );
}

export default function Carousel({ items }) {
  const track = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const root = track.current;
    const slides = [...root.children];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setCurrent(slides.indexOf(e.target));
        }
      },
      { root, threshold: 0.6 }
    );
    slides.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  const go = (i) => {
    const n = items.length;
    const next = (i + n) % n;
    const slide = track.current.children[next];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.current.scrollTo({
      left: slide.offsetLeft - (track.current.clientWidth - slide.clientWidth) / 2,
      behavior: reduce ? "auto" : "smooth",
    });
  };

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label="Selected projects">
      <ul className="track" ref={track}>
        {items.map((p, i) => (
          <li
            key={p.id}
            id={`project-${p.id}`}
            className="slide"
            style={{ "--slide": p.color }}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}: ${p.title}`}
          >
            <article className="paper">
              <header>
                <h3 translate="no">{p.title}</h3>
                <p className="meta">
                  {p.kind}
                  {p.when ? `, ${p.when}` : ""}
                </p>
              </header>
              <p className="summary">{p.summary}</p>
              <Parts parts={p.parts} flow={p.flow} label={`${p.title} parts`} />
              <ul className="links">
                {p.links.map((l) => (
                  <li key={l.url}>
                    <a href={l.url} target="_blank" rel="noopener noreferrer">
                      {l.text}
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ul>
      <button type="button" className="round prev" onClick={() => go(current - 1)} aria-label="Previous project">
        <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M30 20 H 10 M18 11 L 9 20 L 18 29" /></svg>
      </button>
      <button type="button" className="round next" onClick={() => go(current + 1)} aria-label="Next project">
        <svg viewBox="0 0 40 40" aria-hidden="true"><path d="M10 20 H 30 M22 11 L 31 20 L 22 29" /></svg>
      </button>
      <p className="carousel-caption" aria-live="polite">
        <span translate="no">{items[current].title}</span>: {current + 1} of {items.length}
      </p>
    </div>
  );
}
