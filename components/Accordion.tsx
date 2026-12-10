'use client';
import { useState } from 'react';

/** FAQ list with a smooth height transition. */
export default function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="acc">
      {items.map((f, i) => (
        <div key={f.q} className={`acc-item ${open === i ? 'is-open' : ''}`} data-reveal="up">
          <h3>
            <button type="button" aria-expanded={open === i} aria-controls={`acc-${i}`} onClick={() => setOpen(open === i ? null : i)}>
              <span>{f.q}</span><i aria-hidden="true" />
            </button>
          </h3>
          <div className="acc-panel" id={`acc-${i}`} role="region"><div><p>{f.a}</p></div></div>
        </div>
      ))}
    </div>
  );
}
