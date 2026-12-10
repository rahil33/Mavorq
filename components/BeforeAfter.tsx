'use client';

import { useId, useState } from 'react';

/** Drag / keyboard comparison. The range input carries the interaction so it is fully accessible. */
export default function BeforeAfter({ before, after, alt, beforeCap, afterCap }: { before: string; after: string; alt: string; beforeCap?: string; afterCap?: string }) {
  const [p, setP] = useState(50);
  const id = useId();
  return (
    <figure className="ba">
      <div className="ba-stage" style={{ ['--p' as string]: `${p}%` }} data-cursor="Drag">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={after} alt={`${alt} — after`} className="ba-img" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={before} alt={`${alt} — before`} className="ba-img ba-top" />
        <span className="ba-tag ba-tag-b">Before</span>
        <span className="ba-tag ba-tag-a">After</span>
        <i className="ba-bar" aria-hidden="true" />
        <label htmlFor={id} className="sr">Compare before and after</label>
        <input id={id} className="ba-range" type="range" min={0} max={100} step={1} value={p} onChange={(e) => setP(Number(e.target.value))} />
      </div>
      {(beforeCap || afterCap) && (<figcaption className="ba-cap"><span>{beforeCap}</span><span>{afterCap}</span></figcaption>)}
    </figure>
  );
}
