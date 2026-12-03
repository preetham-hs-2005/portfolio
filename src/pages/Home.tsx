import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Download, Github, Linkedin, Menu, Moon, Pause, Play, Sun, X } from 'lucide-react';
import { achievements, certifications, experience, projects, skillGroups, type Project } from '@/lib/data';

const RaceCar = lazy(() => import('@/components/RaceCar'));

type Mode = 'light' | 'dark';

const resume = '/Preetham_HS_Resume.pdf';
const email = 'preetham.achar30@gmail.com';
const github = 'https://github.com/preetham-hs-2005';
const linkedin = 'https://www.linkedin.com/in/preetham-h-s-831a30299';

const navLinks = [
  ['Projects', '#work'], ['Experience', '#experience'], ['About', '#about'],
  ['Skills', '#skills'], ['Credentials', '#credentials'], ['Contact', '#contact'],
];

function Header({ mode, onTheme }: { mode: Mode; onTheme: () => void }) {
  const [open, setOpen] = useState(false);
  return <header className="header" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      event.currentTarget.querySelector<HTMLButtonElement>('.menu-toggle')?.focus();
    }
  }}>
    <div className="header-inner shell">
      <a href="#top" className="wordmark" aria-label="Preetham H S, back to top">P<span>HS</span></a>
      <nav id="main-navigation" className={open ? 'is-open' : ''} aria-label="Portfolio navigation">
        {navLinks.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <a className="header-resume" href={resume} download>Résumé <Download size={16} /></a>
        <button type="button" aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`} onClick={onTheme}>
          {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button type="button" className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="main-navigation" aria-expanded={open} onClick={() => setOpen(value => !value)}>
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
    </div>
  </header>;
}

function Hero() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const replay = useRef(0);
  const scrollFrame = useRef(0);
  const [position, setPosition] = useState(22);
  const [playing, setPlaying] = useState(false);
  const [carReady, setCarReady] = useState(false);

  const stopFlyby = () => {
    cancelAnimationFrame(replay.current);
    replay.current = 0;
    setPlaying(false);
  };

  useEffect(() => {
    let lastProgress = -1;
    const syncScroll = () => {
      if (scrollFrame.current || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      scrollFrame.current = requestAnimationFrame(() => {
        scrollFrame.current = 0;
        const hero = section.current;
        const pin = stage.current;
        if (!hero || !pin) return;
        const travel = hero.offsetHeight - pin.offsetHeight;
        if (travel <= 0) return;
        const top = Number.parseFloat(getComputedStyle(pin).top);
        const progress = Math.min(1, Math.max(0, (top - hero.getBoundingClientRect().top) / travel));
        if (progress === lastProgress) return;
        lastProgress = progress;
        if (progress > 0 && progress < 1) stopFlyby();
        if (!replay.current) setPosition(22 + progress * 75);
      });
    };
    window.addEventListener('scroll', syncScroll, { passive: true });
    window.addEventListener('resize', syncScroll);
    syncScroll();
    return () => {
      window.removeEventListener('scroll', syncScroll);
      window.removeEventListener('resize', syncScroll);
      cancelAnimationFrame(scrollFrame.current);
      cancelAnimationFrame(replay.current);
    };
  }, []);

  const toggleFlyby = () => {
    if (replay.current) {
      stopFlyby();
      return;
    }
    const from = position >= 96 ? 16 : position;
    const start = performance.now();
    setPlaying(true);
    const play = (now: number) => {
      const time = Math.min(1, (now - start) / 2600);
      setPosition(from + (100 - from) * (time * time * (3 - 2 * time)));
      if (time < 1) replay.current = requestAnimationFrame(play);
      else stopFlyby();
    };
    replay.current = requestAnimationFrame(play);
  };

  return <section className="hero" id="top" aria-labelledby="hero-title" ref={section}>
    <div className="hero-pin" ref={stage}>
      <img className="track-photo" src="/night-circuit.webp" width="1600" height="800" alt="" fetchPriority="high" />
      <div className="hero-shell shell">
        <div className="hero-top">
          <p className="hero-availability"><span /> Open to AI/ML opportunities</p>
          <a className="hero-project" href="#f1-prediction">F1 Prediction League <ArrowUpRight size={15} /></a>
        </div>
        <h1 id="hero-title">Preetham <span>H S.</span></h1>
        <div className="car-stage" data-ready={carReady || undefined} aria-hidden="true">
          <Suspense fallback={null}><RaceCar position={position} onReady={setCarReady} /></Suspense>
        </div>
        <div className="hero-bottom">
          <div className="hero-copy">
            <p className="hero-role">AI / ML Engineer</p>
            <p>Building LLM agents, computer vision models, and the software that puts them to work.</p>
            <a href="#work" className="hero-cta">Explore my work <ArrowDown size={18} /></a>
          </div>
          {carReady && <div className="car-controls">
            <button type="button" onClick={toggleFlyby} aria-label={playing ? 'Pause flyby' : 'Play flyby'}>{playing ? <Pause size={17} /> : <Play size={17} />}</button>
            <label><span>Camera angle</span><input type="range" min="0" max="100" value={Math.round(position)} onChange={event => {
              stopFlyby();
              setPosition(Number(event.target.value));
            }} /></label>
          </div>}
        </div>
      </div>
    </div>
  </section>;
}

function Tags({ items }: { items: string[] }) {
  return <ul className="tags" role="list" aria-label="Technologies">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.source && !project.demo) return null;
  return <div className="project-links">
    {project.source && <a href={project.source} target="_blank" rel="noopener noreferrer" aria-label={`Source code for ${project.title}`}><Github size={16} /> Source <ArrowUpRight size={14} /></a>}
    {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Live site for ${project.title}`}>Live site <ArrowUpRight size={14} /></a>}
  </div>;
}

function Work() {
  const [activeId, setActiveId] = useState(projects[0].id);
  const active = projects.find(project => project.id === activeId) ?? projects[0];
  const activeIndex = projects.indexOf(active);

  useEffect(() => {
    const syncProject = () => {
      const id = location.hash.slice(1);
      if (!projects.some(project => project.id === id)) return;
      setActiveId(id);
      document.getElementById('work')?.scrollIntoView();
    };
    syncProject();
    window.addEventListener('hashchange', syncProject);
    return () => window.removeEventListener('hashchange', syncProject);
  }, []);

  const selectProject = (id: string) => {
    setActiveId(id);
    history.replaceState(null, '', `#${id}`);
  };

  return <section className="work content-section shell" id="work" aria-labelledby="work-title">
    <div className="work-header"><h2 id="work-title">Selected work.</h2><p>{projects.length} projects</p></div>
    <div className="project-layout">
      <div className="project-selector" role="group" aria-label="Choose a project">
        {projects.map((project, index) => <button type="button" key={project.id} aria-pressed={active.id === project.id} aria-controls="project-detail" onClick={() => selectProject(project.id)}>
          <span className="project-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <span>{project.title}</span><ArrowUpRight size={16} aria-hidden="true" />
        </button>)}
      </div>
      <div className="project-detail" id="project-detail">
        <p className="sr-only" role="status">Showing {active.title}</p>
        <div className="project-marker" aria-hidden="true">{String(activeIndex + 1).padStart(2, '0')}</div>
        <article key={active.id}>
          <p className="category">{active.category}</p>
          <h3>{active.title}</h3>
          <p className="summary">{active.summary}</p>
          <p className="contribution">{active.contribution}</p>
          <p className="result">{active.outcome}</p>
          <Tags items={active.stack} />
          <ProjectLinks project={active} />
        </article>
        <div className="project-pager" aria-label="Browse projects">
          <button type="button" aria-label="Previous project" onClick={() => selectProject(projects[(activeIndex - 1 + projects.length) % projects.length].id)}><ArrowLeft size={19} /></button>
          <span>{activeIndex + 1} / {projects.length}</span>
          <button type="button" aria-label="Next project" onClick={() => selectProject(projects[(activeIndex + 1) % projects.length].id)}><ArrowRight size={19} /></button>
        </div>
      </div>
    </div>
  </section>;
}

function Experience() {
  return <section className="content-section shell" id="experience" aria-labelledby="experience-title">
    <h2 id="experience-title">Experience</h2>
    {experience.map(item => <article className="experience-row" key={item.company}>
      <div><p className="category">{item.date}</p><p>{item.place}</p></div>
      <div><p className="company">{item.company}</p><h3>{item.role}</h3><p>{item.description}</p><Tags items={item.tags} /></div>
    </article>)}
  </section>;
}

function About() {
  return <section className="content-section about shell" id="about" aria-labelledby="about-title">
    <div className="about-photo"><img src="/preetham-portrait-2026.png" alt="Preetham H S" width="1099" height="1431" loading="lazy" /></div>
    <div>
      <h2 id="about-title">About me.</h2>
      <p>I work across the stack, from evaluating machine learning models to building interfaces people can use.</p>
      <p>I’m studying Artificial Intelligence and Machine Learning at BNM Institute of Technology in Bengaluru. I graduate in 2027 and currently hold a 9.0/10 CGPA.</p>
    </div>
  </section>;
}

function Skills() {
  return <section className="content-section shell" id="skills" aria-labelledby="skills-title">
    <h2 id="skills-title">Skills</h2>
    <div className="skills-grid">{skillGroups.map(group => <article key={group.title}>
      <h3>{group.title}</h3><Tags items={group.items} />
    </article>)}</div>
  </section>;
}

function Credentials() {
  return <section className="content-section shell" id="credentials" aria-labelledby="credentials-title">
    <h2 id="credentials-title">Credentials</h2>
    <div className="credentials-grid">
      <div>
        <h3>Certifications & training</h3>
        <ul className="credential-list" role="list">
          {certifications.map(item => <li key={item.name}>
            <div><strong>{item.name}</strong><span>{item.issuer}</span></div>
            {item.verificationUrl && <a href={item.verificationUrl} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${item.name} on Credly`}>Verify <ArrowUpRight size={15} /></a>}
          </li>)}
        </ul>
      </div>
      <div>
        <h3>Achievements</h3>
        <ul className="credential-list" role="list">
          {achievements.map(item => <li key={item.name}><div><strong>{item.name}</strong><span>{item.detail}</span></div></li>)}
        </ul>
      </div>
    </div>
  </section>;
}

function Contact() {
  return <footer className="content-section contact shell" id="contact" aria-labelledby="contact-title">
    <h2 id="contact-title">Contact</h2>
    <a className="contact-email" href={`mailto:${email}`}>{email} <ArrowUpRight size={21} /></a>
    <div className="contact-links">
      <a href={github} target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub</a>
      <a href={linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17} /> LinkedIn</a>
      <a href={resume} download><Download size={17} /> Résumé</a>
    </div>
  </footer>;
}

export default function Home({ initialMode }: { initialMode: Mode }) {
  const [mode, setMode] = useState(initialMode);
  const toggleTheme = () => {
    const next = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem('portfolio-theme', next);
  };

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header mode={mode} onTheme={toggleTheme} />
    <main id="main" tabIndex={-1}><Hero /><Work /><Experience /><About /><Skills /><Credentials /></main>
    <Contact />
  </>;
}
