'use client';
import { useEffect } from 'react';
import { gsap, prefersReduced } from '@/lib/gsap';

/** Magnetic pull on buttons and [data-magnetic] elements (mouse only). */
export default function Fx() {
  useEffect(() => {
    if (prefersReduced() || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let cur: HTMLElement | null = null;
    const reset = () => { if (cur) gsap.to(cur, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1,0.45)' }); cur = null; };
    const move = (e: PointerEvent) => {
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>('.btn, [data-magnetic]') ?? null;
      if (t !== cur) reset();
      if (!t) return;
      cur = t;
      const r = t.getBoundingClientRect();
      gsap.to(t, { x: (e.clientX - (r.left + r.width / 2)) * 0.28, y: (e.clientY - (r.top + r.height / 2)) * 0.4, duration: 0.4, ease: 'power3.out' });
    };
    addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', reset);
    return () => { removeEventListener('pointermove', move); document.documentElement.removeEventListener('pointerleave', reset); };
  }, []);
  return null;
}
