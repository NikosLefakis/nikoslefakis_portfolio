import { tickerTech } from "@/data/skills";

export default function Ticker() {
  // Two copies so the -50% translate loops without a visible jump.
  const items = [...tickerTech, ...tickerTech];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {items.map(({ name, path }, i) => (
          <span key={i} className="ticker__item">
            <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor"><path d={path} /></svg>
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
