import React, { useEffect, useRef, useState } from 'react';
import { PROFILE, PROJECTS, SKILLS } from './data';

const MARKERS = ['var(--m1)', 'var(--m2)', 'var(--m3)', 'var(--m4)', 'var(--m5)'];
const marker = (i) => MARKERS[i % MARKERS.length];

/* Adds the "in" class once, when the element first scrolls into view.
   Everything is fully visible before that; the class only triggers the entrance animation. */
function useReveal(initial = false) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(initial);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return undefined;
    if (!('IntersectionObserver' in window)) { setSeen(true); return undefined; }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: 0.18 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [seen]);
  return [ref, seen ? 'in' : ''];
}

function Reveal({ as: Tag = 'div', className = '', initial = false, children, ...rest }) {
  const [ref, cls] = useReveal(initial);
  return <Tag ref={ref} className={`${className} ${cls}`.trim()} {...rest}>{children}</Tag>;
}

const Circle = () => (
  <svg viewBox="0 0 300 70" preserveAspectRatio="none" aria-hidden="true">
    <path className="s r d" pathLength="1" style={{ '--dd': '1.4s', '--dl': '.8s' }}
      d="M20 36C10 8 200 -4 270 16S290 62 150 64 6 56 14 26 120 6 160 6" />
  </svg>
);

const Underline = () => (
  <svg className="ul" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
    <path className="s r d" pathLength="1" d="M3 12C30 2 40 20 70 10S110 2 140 12s40 8 70-2 60 6 86 0" />
  </svg>
);

const Tick = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path className="s r t d" pathLength="1" d="M3 11l5 5L17 4" />
  </svg>
);

function Nav() {
  const link = (href, label) => (
    <a href={href}>
      {label}
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
        <path className="s t r" d="M8 22C6 6 90 2 96 18S60 38 20 34 4 10 30 6" />
      </svg>
    </a>
  );
  return (
    <header className="nav">
      <div className="wrap">
        <a className="logo" href="#atas">kharisman.</a>
        <nav className="links" aria-label="Menu">
          {link('#skill', 'Skill')}
          {link('#proyek', 'Proyek')}
          {link('#kontak', 'Kontak')}
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="wrap hero in" id="hero">
      <div>
        <span className="hi">halo, nama saya</span>
        <h1 className="disp">
          Kharisman <span className="mk" style={{ '--c': 'var(--m1)' }}>Anggelo</span>
        </h1>
        <div className="role disp">
          Full Stack Developer
          <Circle />
        </div>
        <p className="lead">
          Mahasiswa Informatika yang membuat aplikasi mobile dengan <b>Flutter</b> dan
          sistem backend dengan <b>Laravel</b>. Halaman ini berisi proyek dan alat yang saya pakai.
        </p>
        <div className="btns">
          <a className="btn slap" style={{ '--c': 'var(--m3)', '--r': '-2deg', '--dl': '.4s' }} href="#proyek">Lihat proyek</a>
          <a className="btn slap" style={{ '--c': 'var(--m2)', '--r': '2deg', '--dl': '.55s' }} href="#kontak">Kirim pesan</a>
        </div>
      </div>

      <div className="stage">
        <svg className="arrow-ph" viewBox="0 0 120 90" aria-hidden="true">
          <path className="s d" pathLength="1" style={{ '--dl': '1.4s' }} d="M8 8C40 70 80 78 108 52M108 52l-18-2M108 52l-4 17" />
        </svg>
        <div className="polaroid slap" style={{ '--r': '-4deg', '--dl': '.3s' }}>
          <img src={`${process.env.PUBLIC_URL}/avatar.jpg`} alt="Foto Kharisman Anggelo" width="272" height="272" />
          <span>ini saya</span>
        </div>
        <div className="sticky n1 slap" style={{ '--c': 'var(--m1)', '--r': '5deg', '--dl': '.8s' }}>
          Flutter di HP, Laravel di server.
        </div>
        <div className="sticky n2 slap" style={{ '--c': 'var(--m2)', '--r': '-5deg', '--dl': '1s' }}>
          Mahasiswa Informatika.
        </div>
        <svg className="fl" style={{ right: '2%', top: '2%', width: 64, '--k': -0.08 }} viewBox="0 0 60 60" aria-hidden="true">
          <path className="s r d" pathLength="1" style={{ '--dl': '1.2s' }} d="M30 4l7 17 18 2-14 12 5 18-16-10-16 10 5-18L5 23l18-2z" />
        </svg>
        <svg className="fl" style={{ left: '40%', bottom: '-2%', width: 70, '--k': 0.06 }} viewBox="0 0 70 70" aria-hidden="true">
          <path className="s d" pathLength="1" style={{ '--dl': '1.4s' }} d="M35 35c0-6 8-6 8 0s-12 10-16 0S36 14 48 22s12 28-6 32-30-8-28-24S34 -2 52 6" />
        </svg>
      </div>
    </section>
  );
}

function SectionHead({ id, title, sub }) {
  return (
    <Reveal className="head">
      <h2 className="disp" id={id}>
        <span>{title}</span>
        <Underline />
      </h2>
      <p className="sub">{sub}</p>
    </Reveal>
  );
}

function Skills() {
  return (
    <section className="sec wrap" id="skill" aria-labelledby="skill-h">
      <SectionHead id="skill-h" title="Yang saya pakai" sub="Satu stack yang dipakai berulang di proyek-proyek saya." />
      <div className="skills">
        {SKILLS.map((g, i) => (
          <Reveal
            as="article"
            key={g.title}
            className={`paper slap${g.wide ? ' sk-wide' : ''}`}
            style={{ '--r': `${[-1.2, 1, -0.8, 1.3, -1][i]}deg`, '--dl': `${(i % 3) * 0.12}s` }}
          >
            <span className="tape" style={{ '--c1': marker(i), '--c2': '#fff', '--tr': `${i % 2 ? 4 : -4}deg` }} />
            <h3 className="disp">
              <svg viewBox="0 0 46 46" className="rough" aria-hidden="true">{g.icon}</svg>
              {g.title}
            </h3>
            <p>{g.blurb}</p>
            <div className="chips">
              {g.items.map((x, j) => (
                <span key={x} className="chip" style={{ '--c': marker(i + j), '--r': `${((j % 3) - 1) * 2}deg` }}>{x}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="sec wrap" id="proyek" aria-labelledby="proyek-h">
      <SectionHead id="proyek-h" title="Proyek saya" sub="Empat proyek dari GitHub. Gambar di sebelahnya tergambar saat kartunya masuk layar." />
      <div className="projs">
        {PROJECTS.map((p, i) => (
          <Reveal as="article" className="proj" key={p.name}>
            <div className="pic">
              <span className="blob" style={{ '--c': p.color, '--r': `${i % 2 ? -8 : 8}deg` }} />
              <svg className="rough" viewBox={p.viewBox} aria-hidden="true">{p.art}</svg>
            </div>
            <div className="paper slap" style={{ '--r': `${i % 2 ? 1.2 : -1.2}deg` }}>
              <span className="tape" style={{ '--c1': marker(i + 1), '--c2': '#fff', '--tr': `${i % 2 ? 5 : -5}deg` }} />
              <span className="status" style={{ '--c': p.color }}>{p.status}</span>
              <span className="no">Proyek {i + 1}</span>
              <h3 className="disp"><span className="mk" style={{ '--c': p.color }}>{p.name}</span></h3>
              <p>{p.desc}</p>
              <ul className="feat">
                {p.features.map((f) => <li key={f}><Tick />{f}</li>)}
              </ul>
              <div className="chips">
                {p.tech.map((t, j) => (
                  <span key={t} className="chip" style={{ '--c': marker(i + j), '--r': `${((j % 3) - 1) * 2}deg` }}>{t}</span>
                ))}
              </div>
              <a className="glink" href={p.url} target="_blank" rel="noopener noreferrer">
                buka di GitHub <span aria-hidden="true">→</span>
              </a>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <Reveal as="section" className="contact wrap" id="kontak" aria-labelledby="kontak-h">
      <div className="cbox slap">
        <svg className="env" viewBox="0 0 110 80" aria-hidden="true">
          <path className="s d" pathLength="1" style={{ '--dl': '.6s' }} d="M8 14h94v58H8zM8 14l47 34 47-34" />
        </svg>
        <h2 className="disp" id="kontak-h">Tulis surat untuk saya</h2>
        <p>Terbuka untuk proyek, kolaborasi, atau sekadar ngobrol soal Flutter dan Laravel.</p>
        <a className="mail" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
        <div className="btns">
          <a className="btn" style={{ '--c': 'var(--m3)', '--r': '-2deg' }} href={PROFILE.github} target="_blank" rel="noopener noreferrer">
            GitHub saya
          </a>
        </div>
      </div>
    </Reveal>
  );
}

function Footer() {
  return (
    <footer className="wrap foot">
      <svg viewBox="0 0 40 40" aria-hidden="true">
        <path className="s r" d="M20 34C4 22 4 8 14 7c4 0 6 3 6 5 0-2 2-5 6-5 10 1 10 15-6 27z" />
      </svg>
      {' '}Digambar pakai pulpen, kertas, dan React. © {new Date().getFullYear()} {PROFILE.name}
    </footer>
  );
}

/* A marker line that draws itself down the page as you scroll, and doodles that drift. */
function useScrollEffects(pageRef, pathRef) {
  useEffect(() => {
    const page = pageRef.current;
    const path = pathRef.current;
    if (!page || !path) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = page.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (-r.top + window.innerHeight * 0.65) / r.height));
      path.style.strokeDashoffset = (1 - p).toFixed(4);
      page.style.setProperty('--sy', window.scrollY);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [pageRef, pathRef]);
}

export default function App() {
  const pageRef = useRef(null);
  const pathRef = useRef(null);
  useScrollEffects(pageRef, pathRef);
  return (
    <div className="page" ref={pageRef}>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.4" />
        </filter>
      </svg>
      <svg className="trail" viewBox="0 0 1000 3600" preserveAspectRatio="none" aria-hidden="true">
        <path ref={pathRef} pathLength="1"
          d="M70 560C260 640 120 840 360 860S620 700 560 900 240 1020 330 1170 700 1180 760 1010 980 1100 880 1350 360 1330 200 1480 120 1700 380 1760 520 1930 460 2150 620 2200 700 2050 940 2160 850 2380 520 2400 300 2600 140 2800 380 2950 560 3050 700 3250" />
      </svg>
      <a className="skip" href="#skill">Lewati ke konten</a>
      <Nav />
      <main id="atas">
        <Hero />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
