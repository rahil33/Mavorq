'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import Logo from './Logo';

/** First visit per session: the mark draws in, a counter runs, then the curtain lifts. */
export default function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    const el = root.current;
    if (html.classList.contains('seen') || !el) { onDone(); return; }
    const finish = () => { try { sessionStorage.setItem('mq-seen', '1'); } catch {} html.classList.add('seen'); };
    const safety = setTimeout(() => { onDone(); finish(); }, 7000);
    const c = { n: 0 };
    const tl = gsap.timeline({ onComplete: () => { clearTimeout(safety); finish(); } });
    tl.fromTo('.pre .logo-body', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.3, ease: 'power3.inOut' }, 0.2)
      .fromTo('.pre .logo-dot', { scale: 0, transformOrigin: '50% 50%' }, { scale: 1, duration: 0.9, ease: 'elastic.out(1,0.4)' }, 1.15)
      .to(c, { n: 100, duration: 1.8, ease: 'power2.inOut', onUpdate: () => { if (count.current) count.current.textContent = String(Math.round(c.n)).padStart(3, '0'); } }, 0.2)
      .fromTo('.pre-line', { scaleX: 0 }, { scaleX: 1, duration: 1.8, ease: 'power2.inOut' }, 0.2)
      .to('.pre-in', { autoAlpha: 0, y: -24, duration: 0.5, ease: 'power3.in' }, '+=0.25')
      .add(onDone)
      .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'power3.inOut' }, '<0.1');
    return () => { clearTimeout(safety); tl.kill(); };
  }, [onDone]);

  return (
    <div ref={root} className="pre" aria-hidden="true">
      <noscript><style>{`.pre{display:none!important}`}</style></noscript>
      <div className="pre-in">
        <Logo variant="mark" />
        <div className="pre-meta"><span ref={count}>000</span><i className="pre-line" /></div>
      </div>
    </div>
  );
}
