'use client';

import { useEffect, type ElementType, type ReactNode, type RefObject } from 'react';
import { gsap, ScrollTrigger, prefersReduced } from '@/lib/gsap';

/** Heading with a masked line reveal. */
export function Mask({ as: Tag = 'h2', className = '', children }: { as?: ElementType; className?: string; children: ReactNode }) {
  return (
    <Tag className={`mask ${className}`}>
      <span className="mask-in" data-reveal="mask">{children}</span>
    </Tag>
  );
}

/** Statement whose words light up as you scroll through it. */
export function Scrub({ text, className = '' }: { text: string; className?: string }) {
  return (
    <p className={`scrub ${className}`} data-scrub>
      {text.split(' ').map((w, i) => (
        <span key={i} className="sw">{w} </span>
      ))}
    </p>
  );
}

/**
 * Scroll-driven motion for everything marked inside `scope`:
 *   data-reveal="mask" line rise · "rule" divider draw · "up" staggered rise · "fade" plain fade
 *   data-scrub        words light up with scroll     · data-parallax="n" gentle drift (n = percent)
 * Hidden start states come from CSS (html.js) so nothing flashes; all skipped for reduced motion.
 */
export function useReveals(scope: RefObject<HTMLElement | null>, ready = true) {
  useEffect(() => {
    const root = scope.current;
    if (!ready || !root || prefersReduced()) return;
    (window as unknown as { __mqReveal?: boolean }).__mqReveal = true;
    const q = <T extends HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel, root);

    const ctx = gsap.context(() => {
      q('[data-reveal="mask"]').forEach((el) =>
        ScrollTrigger.create({
          trigger: el.parentElement ?? el, start: 'top 92%', once: true,
          onEnter: () => gsap.fromTo(el, { yPercent: 112, visibility: 'visible' }, { yPercent: 0, duration: 1.1, ease: 'power4.out' }),
        }),
      );
      q('[data-reveal="rule"]').forEach((el) =>
        ScrollTrigger.create({
          trigger: el, start: 'top 95%', once: true,
          onEnter: () => gsap.fromTo(el, { scaleX: 0, visibility: 'visible' }, { scaleX: 1, duration: 1.3, ease: 'power3.inOut' }),
        }),
      );
      ScrollTrigger.batch(q('[data-reveal="up"]'), {
        start: 'top 93%', once: true,
        onEnter: (b) => gsap.fromTo(b, { y: 32, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out', stagger: 0.09, overwrite: true }),
      });
      q('[data-scrub]').forEach((el) =>
        gsap.fromTo(el.querySelectorAll('.sw'), { opacity: 0.16 }, {
          opacity: 1, ease: 'none', stagger: 0.12,
          scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 50%', scrub: true },
        }),
      );
      q('[data-parallax]').forEach((el) => {
        const amt = parseFloat(el.dataset.parallax ?? '0');
        if (!amt) return;
        gsap.fromTo(el, { yPercent: -amt }, { yPercent: amt, ease: 'none', scrollTrigger: { trigger: el.parentElement ?? el, start: 'top bottom', end: 'bottom top', scrub: true } });
      });
    }, root);

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener('load', refresh);
    const t = setTimeout(refresh, 700);
    return () => { window.removeEventListener('load', refresh); clearTimeout(t); ctx.revert(); };
  }, [scope, ready]);
}
