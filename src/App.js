import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  FaGithub, FaEnvelope, FaArrowRight, FaArrowUpRightFromSquare as FaArrowUpRight, FaBars, FaXmark as FaTimes,
  FaMoon, FaSun, FaCheck, FaHeart,
} from 'react-icons/fa6';
import { NAV, PROFILE, PROJECTS, STATS, TECH } from './data';

const EASE = [0.22, 1, 0.36, 1];

/* ---------- helpers ---------- */

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved) return saved;
    } catch (e) { /* ignore */ }
    return 'dark';
  });
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('theme', theme); } catch (e) { /* ignore */ }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))];
}

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

/* ---------- small animation primitives ---------- */

function Reveal({ children, delay = 0, y = 32, className = '', as = 'div' }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </Tag>
  );
}

function SplitWords({ text, className = '', delay = 0, inView = false }) {
  const words = text.split(' ');
  const trigger = inView
    ? { whileInView: 'show', viewport: { once: true, margin: '-80px' } }
    : { animate: 'show' };
  return (
    <motion.span
      className={className}
      initial="hidden"
      {...trigger}
      transition={{ staggerChildren: 0.07, delayChildren: delay }}
      aria-label={text}
    >
      {words.map((w, i) => (
        <span className="word-mask" key={i} aria-hidden="true">
          <motion.span
            className="word"
            variants={{ hidden: { y: '110%' }, show: { y: 0 } }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </motion.span>
  );
}

function CountUp({ to, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return undefined;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, reduce]);
  return <span ref={ref}>{n}{suffix}</span>;
}

function Magnetic({ children, className = '', ...props }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 18 });
  const onMove = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.25);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35);
  };
  const reset = () => { x.set(0); y.set(0); };
  return (
    <motion.a
      ref={ref}
      className={className}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={reset}
      whileTap={{ scale: 0.96 }}
      {...props}
    >
      {children}
    </motion.a>
  );
}

/* ---------- chrome: progress bar, cursor, navbar ---------- */

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });
  return <motion.div className="scroll-progress" style={{ scaleX }} />;
}

function CursorGlow() {
  const fine = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduce = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 400, damping: 30, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 400, damping: 30, mass: 0.4 });
  useEffect(() => {
    if (!fine || reduce) return undefined;
    const move = (e) => { x.set(e.clientX); y.set(e.clientY); };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, [fine, reduce, x, y]);
  if (!fine || reduce) return null;
  return <motion.div className="cursor-glow" style={{ x: sx, y: sy }} aria-hidden="true" />;
}

function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(NAV.map((n) => n.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? 'is-scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
      >
        <a href="#home" className="brand" aria-label="Back to top">
          <span className="brand-mark">K</span>
          <span className="brand-name">Kharisman</span>
        </a>

        <nav className="nav-links" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={active === n.id ? 'active' : ''}>
              {active === n.id && (
                <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
              )}
              <span className="nav-label">{n.label}</span>
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2 }}
                className="icon-swap"
              >
                {theme === 'dark' ? <FaSun /> : <FaMoon />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="pill-btn nav-gh">
            <FaGithub /> GitHub
          </a>
          <button className="icon-btn menu-btn" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}>
            <FaBars />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <button className="icon-btn menu-close" onClick={() => setOpen(false)} aria-label="Close menu">
              <FaTimes />
            </button>
            <nav aria-label="Mobile">
              {NAV.map((n, i) => (
                <motion.a
                  key={n.id}
                  href={`#${n.id}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.6, ease: EASE }}
                >
                  <span className="mm-index">0{i + 1}</span> {n.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ---------- sections ---------- */

function Hero() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const blobY1 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 180]);
  const blobY2 = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, reduce ? 1 : 0]);

  return (
    <section id="home" className="hero" ref={ref}>
      <div className="aurora" aria-hidden="true">
        <motion.div className="blob blob-a" style={{ y: blobY1 }} />
        <motion.div className="blob blob-b" style={{ y: blobY2 }} />
        <motion.div className="blob blob-c" style={{ y: blobY1 }} />
        <div className="grid-overlay" />
      </div>

      <motion.div className="hero-inner" style={{ y: contentY, opacity: contentOpacity }}>
        <motion.div
          className="avatar"
          initial={{ opacity: 0, scale: 0.6, rotate: -12 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.2 }}
        >
          <span className="avatar-ring" aria-hidden="true" />
          <img src={PROFILE.avatar} alt={PROFILE.name} width="132" height="132" />
          <span className="status-dot" title="Open to opportunities" />
        </motion.div>

        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7, ease: EASE }}
        >
          <span className="pulse" /> Available for new projects
        </motion.p>

        <h1 className="hero-title">
          <SplitWords text="Hi, I'm" delay={0.5} className="line" />
          <br />
          <SplitWords text={PROFILE.name} delay={0.7} className="line gradient-text" />
        </h1>

        <motion.p
          className="hero-lead"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8, ease: EASE }}
        >
          A <strong>Full Stack Developer</strong> crafting fast, friendly apps with{' '}
          <strong>Flutter</strong> on mobile and <strong>Laravel</strong> on the backend.
        </motion.p>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.8, ease: EASE }}
        >
          <Magnetic href="#projects" className="btn btn-primary">
            View projects <FaArrowRight />
          </Magnetic>
          <Magnetic href={`mailto:${PROFILE.email}`} className="btn btn-ghost">
            <FaEnvelope /> Say hello
          </Magnetic>
        </motion.div>

        <motion.dl
          className="stats"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8, ease: EASE }}
        >
          {STATS.map((s) => (
            <div key={s.label} className="stat">
              <dt>{s.label}</dt>
              <dd><CountUp to={s.value} suffix={s.suffix} /></dd>
            </div>
          ))}
        </motion.dl>
      </motion.div>

      <a href="#tech" className="scroll-hint" aria-label="Scroll to content">
        <span className="mouse"><span className="wheel" /></span>
      </a>
    </section>
  );
}

function Marquee() {
  const items = TECH.flatMap((g) => g.items);
  const loop = [...items, ...items];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {loop.map((t, i) => {
          const Icon = t.icon;
          return (
            <span className="marquee-item" key={i}>
              <Icon style={{ color: t.color }} /> {t.name}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function SectionHead({ kicker, title, sub }) {
  return (
    <div className="section-head">
      <Reveal as="p" className="kicker">{kicker}</Reveal>
      <h2 className="section-title"><SplitWords text={title} inView /></h2>
      <Reveal as="p" className="section-sub" delay={0.15}>{sub}</Reveal>
    </div>
  );
}

function SpotlightCard({ children, className = '', style, ...rest }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div className={`spotlight ${className}`} onMouseMove={onMove} style={style} {...rest}>
      {children}
    </div>
  );
}

function TechSection() {
  return (
    <section id="tech" className="section">
      <div className="container">
        <SectionHead kicker="01 — Skills" title="Tools I build with" sub="A focused stack, used across real projects." />
        <div className="bento">
          {TECH.map((group, gi) => (
            <motion.div
              key={group.title}
              className={`bento-cell bento-${gi}`}
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: (gi % 3) * 0.1, ease: EASE }}
            >
              <SpotlightCard className="bento-card">
                <h3>{group.title}</h3>
                <p>{group.blurb}</p>
                <ul>
                  {group.items.map((t, i) => {
                    const Icon = t.icon;
                    return (
                      <motion.li
                        key={t.name}
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.25 + i * 0.07, duration: 0.5, ease: EASE }}
                        whileHover={{ y: -3 }}
                      >
                        <Icon style={{ color: t.color }} /> {t.name}
                      </motion.li>
                    );
                  })}
                </ul>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, total, progress, stack }) {
  const Icon = project.icon;
  const target = 1 - (total - 1 - index) * 0.045;
  const scale = useTransform(progress, [index / total, 1], [1, target]);
  return (
    <div className="stack-slot" style={stack ? { top: `calc(96px + ${index * 22}px)` } : undefined}>
      <motion.article
        className="project"
        style={{ '--c': project.color, scale: stack ? scale : 1 }}
      >
        <SpotlightCard className="project-inner">
          <div className="project-visual">
            <span className="project-no">0{index + 1}</span>
            <motion.div
              className="project-icon"
              whileInView={{ rotate: [0, -8, 0] }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: EASE }}
            >
              <Icon />
            </motion.div>
            <span className="project-type">{project.type}</span>
          </div>

          <div className="project-body">
            <div className="chips">
              {project.platform.map((p) => <span key={p} className="chip chip-solid">{p}</span>)}
            </div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <ul className="features">
              {project.features.map((f) => (
                <li key={f}><FaCheck /> {f}</li>
              ))}
            </ul>
            <div className="chips">
              {project.tech.map((t) => <span key={t} className="chip">{t}</span>)}
            </div>
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
              <FaGithub /> View on GitHub <FaArrowUpRight />
            </a>
          </div>
        </SpotlightCard>
      </motion.article>
    </div>
  );
}

function ProjectsSection() {
  const ref = useRef(null);
  const wide = useMediaQuery('(min-width: 900px)');
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const stack = wide && !reduce;

  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHead kicker="02 — Work" title="Featured projects" sub="Selected work from my GitHub. Scroll to explore." />
        <div className={`project-stack ${stack ? 'is-stacked' : ''}`} ref={ref}>
          {PROJECTS.map((p, i) => (
            <ProjectCard
              key={p.id}
              project={p}
              index={i}
              total={PROJECTS.length}
              progress={scrollYProgress}
              stack={stack}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <Reveal className="contact-card">
          <div className="aurora small" aria-hidden="true">
            <div className="blob blob-a" />
            <div className="blob blob-b" />
          </div>
          <p className="kicker">03 — Contact</p>
          <h2 className="contact-title">
            <SplitWords text="Let's build something great together." inView />
          </h2>
          <p className="section-sub">
            Open to new projects, collaborations, and opportunities. My inbox is always open.
          </p>
          <div className="hero-cta center">
            <Magnetic href={`mailto:${PROFILE.email}`} className="btn btn-primary">
              <FaEnvelope /> {PROFILE.email}
            </Magnetic>
            <Magnetic href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <FaGithub /> GitHub
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>© {new Date().getFullYear()} {PROFILE.name}. Informatics student.</p>
        <p>Built with <FaHeart className="heart" aria-label="love" /> React &amp; Framer Motion</p>
        <a href="#home" className="to-top">Back to top ↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  const [theme, toggleTheme] = useTheme();
  return (
    <div className="app">
      <a className="skip-link" href="#tech">Skip to content</a>
      <ScrollProgress />
      <CursorGlow />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Marquee />
        <TechSection />
        <ProjectsSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
