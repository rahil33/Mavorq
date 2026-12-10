import type { ReactNode } from 'react';
import Logo from './Logo';

/** Typography-led page hero with a drifting ghost of the logo mark behind it. */
export default function PageHero({ id, kicker, title, lead, actions, image }: { id: string; kicker: string; title: ReactNode; lead: string; actions: ReactNode; image?: string }) {
  return (
    <section className="ph" aria-labelledby={id}>
      {image ? (
        <div className="ph-img" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" fetchPriority="high" />
        </div>
      ) : (
        <div className="ghost" aria-hidden="true"><Logo variant="mark" /></div>
      )}
      <p className="kicker" data-reveal="up">{kicker}</p>
      <h1 id={id} className="mask display ph-title"><span className="mask-in" data-reveal="mask">{title}</span></h1>
      <p className="lead" data-reveal="up">{lead}</p>
      <div className="actions" data-reveal="up">{actions}</div>
    </section>
  );
}
