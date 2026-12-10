'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { TLink } from './TransitionProvider';
import { QuoteButton } from './QuoteModal';
import Logo from './Logo';
import { CONTACT } from '@/lib/content';

export default function Nav() {
  const path = usePathname();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const world = path.startsWith('/aviation') ? 'air' : 'auto';

  useEffect(() => {
    let last = scrollY;
    const on = () => {
      const y = scrollY;
      setSolid(y > 40);
      setHidden(y > last && y > 400);
      last = y;
    };
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', esc);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', esc); document.body.style.overflow = ''; };
  }, [open]);

  return (
    <header className={`nav ${solid ? 'is-solid' : ''} ${hidden && !open ? 'is-hidden' : ''} ${open ? 'is-open' : ''}`}>
      <TLink href="/" className="nav-brand" aria-label="MavorQ — home" onClick={() => setOpen(false)} data-magnetic>
        <Logo variant="mark" />
        <span>MAVORQ</span>
      </TLink>
      <nav className="nav-links" aria-label="Primary">
        <TLink href="/" aria-current={world === 'auto' ? 'page' : undefined}>Automotive</TLink>
        <TLink href="/aviation" aria-current={world === 'air' ? 'page' : undefined}>Aviation</TLink>
        <QuoteButton className="btn btn-line btn-sm" topic={{ world }} data-cursor="Quote">Get a quote</QuoteButton>
      </nav>
      <button type="button" className="nav-burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((v) => !v)}>
        <span className="sr">{open ? 'Close menu' : 'Open menu'}</span>
        <i /><i />
      </button>
      <div id="menu" className="menu" aria-hidden={!open}>
        <TLink href="/" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>Automotive</TLink>
        <TLink href="/aviation" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>Aviation</TLink>
        <QuoteButton className="menu-quote" topic={{ world }} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>Get a quote</QuoteButton>
        <p>
          <a href={CONTACT.phoneHref} tabIndex={open ? 0 : -1}>{CONTACT.phone}</a><br />
          <a href={`mailto:${CONTACT.email}`} tabIndex={open ? 0 : -1}>{CONTACT.email}</a>
        </p>
      </div>
    </header>
  );
}
