'use client';

import { useRef, useState } from 'react';
import { AIR, AIR_RISK } from '@/lib/content';
import Nav from './Nav';
import Footer from './Footer';
import Inquiry from './Inquiry';
import PageHero from './PageHero';
import Marquee from './Marquee';
import BeforeAfter from './BeforeAfter';
import { QuoteButton } from './QuoteModal';
import { TLink, useTransition } from './TransitionProvider';
import { Mask, useReveals } from './Reveal';

const two = (n: number) => String(n).padStart(2, '0');

export default function AirPage() {
  const main = useRef<HTMLElement>(null);
  const { covered } = useTransition();
  const [tab, setTab] = useState(0);
  const [tt, setTt] = useState(0);
  useReveals(main, !covered);
  const sv = AIR.serviceSections[tab];
  const TR = AIR.training;
  const ts = TR.services[tt];

  return (
    <main id="main" ref={main} className="world-air">
      <Nav />
      <PageHero
        id="vh-h"
        kicker="Business aviation · Chennai"
        title="Aircraft appearance management"
        image="/images/air-hero.webp"
        lead={AIR.tag}
        actions={<>
          <QuoteButton className="btn btn-solid" topic={{ world: 'air' }} data-cursor="Quote">Request a quote</QuoteButton>
          <TLink href="#quote" className="btn btn-line">Fleet categories</TLink>
        </>}
      />
      <Marquee items={AIR.services} />

      <section className="sec" aria-labelledby="vo-h">
        <Mask as="h2" className="display"><span id="vo-h">{AIR.overviewTitle}</span></Mask>
        <div className="split">
          <div>
            <p className="lead" data-reveal="up">{AIR.overview}</p>
            <blockquote data-reveal="up">{AIR.philosophy}</blockquote>
          </div>
          <ol className="grid2">
            {AIR.pillars.map((p) => (<li key={p.t} data-reveal="up"><h3>{p.t}</h3><p>{p.d}</p></li>))}
          </ol>
        </div>
        <div className="risk">
          <p className="kicker" data-reveal="up">Risk management</p>
          {AIR_RISK.map((t) => (<p key={t} data-reveal="up">{t}</p>))}
        </div>
      </section>

      <section className="sec" id="services" aria-labelledby="sx-h">
        <p className="kicker" data-reveal="up">Our services</p>
        <Mask as="h2" className="display"><span id="sx-h">Three ways we care for your aircraft</span></Mask>
        <div className="tabs" role="tablist" aria-label="Services" data-reveal="up">
          {AIR.serviceSections.map((v, i) => (
            <button key={v.id} role="tab" id={`tab-${v.id}`} aria-selected={tab === i} aria-controls="tab-panel" className="tab" onClick={() => setTab(i)}>
              <span>{two(i + 1)}</span>{v.title}
            </button>
          ))}
        </div>
        <div className="panel" id="tab-panel" role="tabpanel" aria-labelledby={`tab-${sv.id}`} key={sv.id}>
          <div>
            <p className="kicker">{sv.short}</p>
            <p className="lead">{sv.intro}</p>
            <p className="for"><b>Suited to</b> {sv.for}</p>
            <QuoteButton className="btn btn-solid" topic={{ world: 'air', service: `Aviation — ${sv.title}` }} data-cursor="Quote">Request a quote</QuoteButton>
          </div>
          <ol className="incl">
            {sv.items.map(([a, b]) => (<li key={a}><b>{a}</b><span>{b}</span></li>))}
          </ol>
        </div>
      </section>

      <section className="sec" aria-labelledby="vf-h">
        <p className="kicker" data-reveal="up">Fleets</p>
        <Mask as="h2" className="display"><span id="vf-h">Fleet categories we support</span></Mask>
        <ul className="cols3 fleets">
          {AIR.fleets.map((f, i) => (
            <li key={f.t}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="fleet-img" src={['/images/air-band.webp', '/images/fleet-turboprops.webp', '/images/fleet-pistons.webp'][i]} alt="" loading="lazy" decoding="async" />
              <div data-reveal="up"><h3>{f.t}</h3><p>{f.d}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="sec trn" id="training" aria-labelledby="tr-h">
        <p className="kicker" data-reveal="up">Training aircraft · Pan-India</p>
        <Mask as="h2" className="display"><span id="tr-h">Reliable care for your training fleet</span></Mask>
        <p className="lead" data-reveal="up">{TR.s}</p>

        <ul className="trn-fleet" aria-label="Training aircraft we detail">
          {TR.fleet.map((a) => (
            <li key={a.name} className={a.wide ? 'is-wide' : undefined} data-reveal="up">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.img} alt={`${a.name} training aircraft`} loading="lazy" decoding="async" />
              <p><b>{a.name}</b><span>{a.kind}</span></p>
            </li>
          ))}
        </ul>

        <p className="kicker trn-k" data-reveal="up">Training aircraft services</p>
        <div className="tabs" role="tablist" aria-label="Training aircraft services" data-reveal="up">
          {TR.services.map((v, i) => (
            <button key={v.id} role="tab" id={`tab-${v.id}`} aria-selected={tt === i} aria-controls="trn-panel" className="tab" onClick={() => setTt(i)}>
              <span>{two(i + 1)}</span>{v.title}
            </button>
          ))}
        </div>
        <div className="panel" id="trn-panel" role="tabpanel" aria-labelledby={`tab-${ts.id}`} key={ts.id}>
          <div>
            <p className="kicker">{ts.short}</p>
            <p className="lead">{ts.intro}</p>
            <QuoteButton className="btn btn-solid" topic={{ world: 'air', service: `Aviation — Training aircraft: ${ts.title}` }} data-cursor="Quote">Request a quote</QuoteButton>
          </div>
          <ol className="incl">
            {ts.items.map(([a, b]) => (<li key={a}><b>{a}</b><span>{b}</span></li>))}
          </ol>
        </div>

        <dl className="trn-facts" data-reveal="up">
          <div><dt>Scope of work</dt><dd>{TR.scope}</dd></div>
          <div><dt>Typical duration</dt><dd><b>{TR.duration[0]}</b> <i>{TR.duration[1]}</i></dd></div>
        </dl>
      </section>

      <section className="sec" aria-labelledby="vp-h">
        <p className="kicker" data-reveal="up">How we work</p>
        <Mask as="h2" className="display"><span id="vp-h">5-stage detailing standard</span></Mask>
        <ol className="steps">
          {AIR.process.map(([t, d], i) => (<li key={t} data-reveal="up"><span>{two(i + 1)}</span><h3>{t}</h3><p>{d}</p></li>))}
        </ol>
      </section>

      <section className="sec" aria-labelledby="vr-h">
        <Mask as="h2" className="display"><span id="vr-h">{AIR.correctionTitle}</span></Mask>
        <p className="lead" data-reveal="up">{AIR.correction}</p>
        <div data-reveal="up">
          <BeforeAfter before="/images/air-before.jpg" after="/images/air-after.jpg" alt="Business jet paint correction" beforeCap={AIR.beforeCap} afterCap={AIR.afterCap} />
          <p className="ba-hint">Drag the handle, or use the arrow keys, to compare · Demonstrated results · paint correction case study</p>
        </div>
        <ol className="grid2 wide-grid">
          {AIR.restorations.map(([t, d], i) => (<li key={t} data-reveal="up"><span className="num">{two(i + 1)}</span><h3>{t}</h3><p>{d}</p></li>))}
        </ol>
      </section>

      <section className="sec" aria-labelledby="vm2-h">
        <Mask as="h2" className="display"><span id="vm2-h">{AIR.ramp.title}</span></Mask>
        <p className="base" data-reveal="up"><i className="dot" /> {AIR.ramp.base} <b>{AIR.ramp.badge}</b></p>
        <div className="split">
          <ul className="ticks">
            {[...AIR.ramp.left, ...AIR.ramp.right].map((x) => (<li key={x} data-reveal="up">{x}</li>))}
          </ul>
          <div>
            <h3 className="sub" data-reveal="up">{AIR.ramp.ron.t}</h3>
            <p className="muted" data-reveal="up">{AIR.ramp.ron.s}</p>
            <span className="rule" data-reveal="rule" />
            <ul className="ticks">{AIR.ramp.ron.items.map((x) => (<li key={x} data-reveal="up">{x}</li>))}</ul>
          </div>
        </div>
        <p className="commit" data-reveal="up"><b>Our ramp commitment.</b> {AIR.ramp.commitment}</p>
      </section>

      <section className="sec" id="quote" aria-labelledby="vx-h">
        <Mask as="h2" className="display"><span id="vx-h">Every aircraft is quoted individually</span></Mask>
        <p className="lead" data-reveal="up">Scope, schedule and surface condition differ for every airframe, so we prepare a clear quote for your aircraft and your ramp. Tell us the type, base and the service you need.</p>
        <ul className="cols4">
          {AIR.categories.map((c) => (<li key={c[0]} data-reveal="up"><h3>{c[0]}</h3><p>{c[1]}</p></li>))}
        </ul>
        <ul className="chips">{AIR.addons.map((a) => (<li key={a} data-reveal="up">{a}</li>))}</ul>
        <div className="actions" data-reveal="up"><QuoteButton className="btn btn-solid" topic={{ world: 'air' }} data-cursor="Quote">Request a quote</QuoteButton></div>
      </section>

      <section className="sec" aria-labelledby="vt-h">
        <Mask as="h2" className="display"><span id="vt-h">Helicopter detailing</span></Mask>
        <p className="lead" data-reveal="up">Available across India.</p>
        <div className="split">
          <div>
            <h3 className="sub" data-reveal="up">{AIR.helicopter.t}</h3>
            <p className="muted" data-reveal="up">{AIR.helicopter.s}</p>
          </div>
          <div>
            <ul className="ticks">{AIR.helicopter.items.map((x) => (<li key={x} data-reveal="up">{x}</li>))}</ul>
          </div>
        </div>
      </section>

      <section className="sec terms" aria-labelledby="vk-h">
        <p className="kicker" data-reveal="up">Terms and conditions</p>
        <h2 id="vk-h" className="sr">Terms and conditions</h2>
        <ul>{AIR.terms.map((t) => (<li key={t} data-reveal="up">{t}</li>))}</ul>
      </section>

      <Inquiry defaultService="Aviation — Aircraft appearance management" />
      <Footer />
    </main>
  );
}
