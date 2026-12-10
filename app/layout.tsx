import type { Metadata, Viewport } from 'next';
import '@fontsource-variable/jost';
import '@fontsource/cormorant-garamond/latin-300';
import '@fontsource/cormorant-garamond/latin-300-italic';
import '@fontsource/cormorant-garamond/latin-400-italic';
import '@fontsource/cormorant-garamond/latin-500-italic';
import './globals.css';
import TransitionProvider from '@/components/TransitionProvider';
import Cursor from '@/components/Cursor';
import Smooth from '@/components/Smooth';
import Fx from '@/components/Fx';
import QuoteModal from '@/components/QuoteModal';
import { LOGO_BODY } from '@/lib/logo';

const TITLE = 'MavorQ | Appearance Care for Luxury Vehicles & Aircraft';
const DESC =
  'A private preservation facility for multi-million-dollar cars and aircraft. Premium automotive detailing and aircraft appearance management, Chennai, India.';

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000'),
  title: TITLE,
  description: DESC,
  keywords: ['auto detailing', 'aircraft detailing', 'ceramic coating', 'paint correction', 'aviation preservation', 'Chennai detailing', 'MavorQ'],
  openGraph: { title: TITLE, description: DESC, siteName: 'MavorQ', locale: 'en_IN', type: 'website' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#050505' };

// Runs before first paint: turns on the hidden start states for reveal animations (never for reduced motion)
// and skips the preloader on repeat visits in the same session.
const boot = `try{var d=document.documentElement,r=matchMedia('(prefers-reduced-motion: reduce)').matches;if(!r)d.classList.add('js');if(r||sessionStorage.getItem('mq-seen'))d.classList.add('seen');setTimeout(function(){if(!window.__mqReveal)d.classList.add('reveal-all')},4500)}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>
        <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
          <defs>
            <path id="mq-body" fillRule="evenodd" d={LOGO_BODY} />
          </defs>
        </svg>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <TransitionProvider>{children}</TransitionProvider>
        <Smooth />
        <Cursor />
        <Fx />
        <QuoteModal />
      </body>
    </html>
  );
}
