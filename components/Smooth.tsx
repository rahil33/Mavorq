'use client';
import { useEffect } from 'react';

/** Inertial wheel scrolling + a thin scroll-progress bar. Skipped for reduced motion and touch devices. */
export default function Smooth() {
  useEffect(() => {
    const bar = document.querySelector<HTMLElement>('.progress');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let target = scrollY, cur = scrollY, raf = 0, wheel = false;
    const max = () => document.documentElement.scrollHeight - innerHeight;
    const paint = () => { if (bar) bar.style.transform = `scaleX(${max() > 0 ? scrollY / max() : 0})`; };
    const tick = () => {
      cur += (target - cur) * 0.09;
      if (Math.abs(target - cur) < 0.4) { cur = target; wheel = false; } else raf = requestAnimationFrame(tick);
      scrollTo(0, cur);
    };
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || document.body.style.overflow === 'hidden') return; // menu / modal open
      e.preventDefault();
      if (!wheel) { cur = scrollY; wheel = true; }
      target = Math.max(0, Math.min(max(), target + e.deltaY));
      cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
    };
    const sync = () => { if (!wheel) target = cur = scrollY; paint(); };
    addEventListener('scroll', sync, { passive: true });
    if (!reduce && matchMedia('(hover: hover) and (pointer: fine)').matches) addEventListener('wheel', onWheel, { passive: false });
    paint();
    return () => { cancelAnimationFrame(raf); removeEventListener('scroll', sync); removeEventListener('wheel', onWheel); };
  }, []);
  return <div className="progress" aria-hidden="true" />;
}
