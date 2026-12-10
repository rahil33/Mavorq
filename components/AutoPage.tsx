'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, prefersReduced } from '@/lib/gsap';
import { AUTO_PROSE, AUTO_WHY, FAQ, MISSION, TAGLINE, VISION } from '@/lib/content';
import Logo from './Logo';
import Nav from './Nav';
import Footer from './Footer';
import Inquiry from './Inquiry';
import Preloader from './Preloader';
import Accordion from './Accordion';
import Typewriter from './Typewriter';
import { QuoteButton } from './QuoteModal';
import { TLink, useTransition } from './TransitionProvider';
import { Mask, Scrub, useReveals } from './Reveal';

const STEPS: [string, string][] = [
  ['Enquire', 'Send us an inquiry by phone, WhatsApp or email.'],
  ['Review', 'We review the vehicle, its paint condition and your schedule.'],
  ['Quote', 'You get a clear quote for the exact work.'],
  ['Detail', 'Our specialists carry it out by hand.'],
  ['Release', 'The vehicle is released after a final quality check.'],
];
const SVC_IMG = ['/images/svc-exterior.webp', '/images/svc-interior.webp', '/images/svc-ceramic.webp', '/images/svc-ppf.webp'];

/** Home page — automotive is the primary world; aviation is offered at the bottom. */
export default function AutoPage() {
  const main = useRef<HTMLElement>(null);
  const [loaded, setLoaded] = useState(false);
  const { covered } = useTransition();
  const ready = loaded && !covered;
  const onDone = useCallback(() => setLoaded(true), []);

  /* Hero: plain typographic entrance. Lines fade up in sequence; opacity and transforms only. */
  useEffect(() => {
    const r = main.current;
    if (!r || !ready || prefersReduced()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1, defaults: { ease: 'power3.out' } });
      tl.fromTo('.hv-w', { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: 1.3, stagger: 0.14 }, 0)
        .fromTo('.hero-fade', { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 }, 0.5)
        .fromTo('.hv-meta li', { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.1 }, 1.0);
    }, r);
    return () => ctx.revert();
  }, [ready]);

  useReveals(main, ready);

  return (
    <main id="main" ref={main} className="world-auto">
      <Nav />
      <Preloader onDone={onDone} />

      <section className="hv" aria-labelledby="ah-h">
        <div className="hv-bg" aria-hidden="true"><i className="hv-orb hv-orb1" /><i className="hv-orb hv-orb2" /><i className="hv-rings" /></div>
        <div className="hv-copy">
          <p className="kicker hero-fade"><i className="dot pulse" /> Automotive care · Chennai</p>
          <h1 id="ah-h" className="hv-title" aria-label="Beyond clean.">
            {['Beyond', 'clean.'].map((w) => (<span key={w} className={w === 'clean.' ? 'hv-w hv-it' : 'hv-w'} aria-hidden="true">{w}</span>))}
          </h1>
          <Typewriter prefix="We specialise in" phrases={AUTO_PROSE.map((x) => x.name)} />
          <p className="lead hero-fade">Luxury detailing for automobiles. Precision, exclusivity and a flawless finish.</p>
          <div className="actions hero-fade">
            <QuoteButton className="btn btn-solid" topic={{ world: 'auto' }} data-cursor="Quote">Get a quote</QuoteButton>
            <TLink href="#inquire" className="btn btn-line">Book consultation</TLink>
          </div>
        </div>

        <ul className="hv-meta" aria-hidden="true">
          <li><b>01</b><span>Precision</span></li>
          <li><b>02</b><span>Exclusivity</span></li>
          <li><b>03</b><span>Flawless finish</span></li>
        </ul>

        <span className="hero-scroll hero-fade" aria-hidden="true"><i /> Scroll</span>
      </section>

      <section className="sec" id="services" aria-labelledby="svc-h">
        <p className="kicker" data-reveal="up">Our services</p>
        <Mask as="h2" className="display"><span id="svc-h">The work.</span></Mask>
        <div className="rows">
          {AUTO_PROSE.map((s, i) => (
            <article key={s.name} className="row">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="row-img" src={SVC_IMG[i]} alt="" loading="lazy" decoding="async" />
              <span className="row-n" data-reveal="up">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="row-t display" data-reveal="up">{s.name}</h3>
              <div className="row-b">
                <p data-reveal="up">{s.text}</p>
                <QuoteButton className="link-arrow" topic={{ world: 'auto', service: s.name }}>Request a quote <i aria-hidden="true">→</i></QuoteButton>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="sec statement" aria-labelledby="vm-h">
        <Mask as="h2" className="display"><span id="vm-h">Preserved, not just cleaned.</span></Mask>
        <div className="cols">
          <article><h3 className="kicker" data-reveal="up">Our vision</h3><Scrub text={VISION} /></article>
          <article><h3 className="kicker" data-reveal="up">Our mission</h3><Scrub text={MISSION} /></article>
        </div>
      </section>

      <section className="sec why" aria-labelledby="why-h">
        <p className="kicker" data-reveal="up">Why MavorQ</p>
        <h2 id="why-h" className="sr">Why MavorQ</h2>
        <Scrub text={AUTO_WHY} className="why-text" />
      </section>

      <section className="sec" aria-labelledby="how-h">
        <p className="kicker" data-reveal="up">How we work</p>
        <Mask as="h2" className="display"><span id="how-h">Five simple steps.</span></Mask>
        <ol className="steps">
          {STEPS.map(([t, d], i) => (
            <li key={t} data-reveal="up"><span>{String(i + 1).padStart(2, '0')}</span><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </section>

      <section className="sec" aria-labelledby="faq-h">
        <p className="kicker" data-reveal="up">FAQ</p>
        <Mask as="h2" className="display"><span id="faq-h">Questions, answered.</span></Mask>
        <Accordion items={FAQ} />
      </section>

      <Inquiry defaultService="Automotive — Full Detail" />

      {/* Aviation: the secondary world, offered last */}
      <TLink href="/aviation" className="band" data-cursor="Enter" aria-label="Explore aviation services">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="band-img" src="/images/air-band.webp" alt="" loading="lazy" decoding="async" width={724} height={720} />
        <span className="band-in">
          <span className="kicker">Also from MavorQ</span>
          <span className="band-title display">Aviation services</span>
          <span className="band-text">Aircraft appearance management for business aviation, with ramp support at VOMM Chennai.</span>
          <span className="band-go"><b>Explore aviation</b><i aria-hidden="true">→</i></span>
        </span>
      </TLink>
      <p className="sr">{TAGLINE}</p>

      <Footer />
    </main>
  );
}
