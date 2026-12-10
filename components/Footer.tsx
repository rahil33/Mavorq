import { CONTACT, TAGLINE } from '@/lib/content';
import { TLink } from './TransitionProvider';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-top">
        <Logo className="foot-logo" />
        <div className="foot-cols">
          <nav aria-label="Footer" className="foot-col">
            <h2 className="kicker">Explore</h2>
            <TLink href="/">Automotive care</TLink>
            <TLink href="/aviation">Aviation services</TLink>
          </nav>
          <div className="foot-col">
            <h2 className="kicker">Concierge</h2>
            <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <span>{CONTACT.city}</span>
          </div>
        </div>
      </div>
      <p className="foot-small">
        <span>{TAGLINE}</span>
        <span>© 2026 MavorQ. All rights reserved.</span>
      </p>
    </footer>
  );
}
