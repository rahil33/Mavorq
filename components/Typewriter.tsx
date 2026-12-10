'use client';

import { useEffect, useState } from 'react';

/** Types each phrase, holds, deletes it, moves on. Reduced motion shows the phrases as static text. */
export default function Typewriter({ phrases, prefix }: { phrases: string[]; prefix?: string }) {
  const [text, setText] = useState('');
  const [still, setStill] = useState(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setStill(true); return; }
    let i = 0, n = 0, del = false, t: number;
    const tick = () => {
      const w = phrases[i];
      n += del ? -1 : 1;
      setText(w.slice(0, n));
      let wait = del ? 38 : 85;
      if (!del && n === w.length) { del = true; wait = 1700; }
      else if (del && n === 0) { del = false; i = (i + 1) % phrases.length; wait = 450; }
      t = window.setTimeout(tick, wait);
    };
    t = window.setTimeout(tick, 400);
    return () => window.clearTimeout(t);
  }, [phrases]);

  return (
    <p className="tw hero-fade">
      <span className="sr">{prefix} {phrases.join(', ')}</span>
      <span aria-hidden="true">
        {prefix && <span className="tw-pre">{prefix} </span>}
        <span className="tw-text">{still ? phrases.join(' · ') : text}</span>
        {!still && <i className="tw-caret" />}
      </span>
    </p>
  );
}
