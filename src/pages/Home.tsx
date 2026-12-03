import { lazy, Suspense, useEffect, useState } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, AudioLines, Award, Download, Eye, FileSearch, Flag,
  Github, HeartHandshake, Linkedin, Mail, MapPin, Menu, Mic, MonitorCog, Moon, ScanLine, Sun, X, type LucideIcon,
} from 'lucide-react';
import { achievements, certifications, experience, projects, skillGroups, type Project } from '@/lib/data';

const OrbitScene = lazy(() => import('@/components/OrbitScene'));

type Mode = 'light' | 'dark';
type Filter = 'All projects' | 'Agentic AI' | 'Vision & audio' | 'Web products';

const navLinks = [
  ['Work', '#work'], ['Experience', '#experience'], ['About', '#about'],
  ['Skills', '#skills'], ['Credentials', '#credentials'], ['Contact', '#contact'],
];

const projectStyles: Partial<Record<string, { icon: LucideIcon; color: string; filter: Exclude<Filter, 'All projects'> }>> = {
  apie: { icon: MonitorCog, color: 'violet', filter: 'Agentic AI' },
  'village-health': { icon: Mic, color: 'mint', filter: 'Agentic AI' },
  'document-intelligence': { icon: FileSearch, color: 'sky', filter: 'Agentic AI' },
  'audio-denoiser': { icon: AudioLines, color: 'rose', filter: 'Vision & audio' },
  'gaze-estimation': { icon: Eye, color: 'sky', filter: 'Vision & audio' },
  'f1-prediction': { icon: Flag, color: 'rose', filter: 'Web products' },
  'mental-wellness': { icon: HeartHandshake, color: 'mint', filter: 'Web products' },
  'thermal-rgb': { icon: ScanLine, color: 'violet', filter: 'Vision & audio' },
};

const filters: Filter[] = ['All projects', 'Agentic AI', 'Vision & audio', 'Web products'];
const resume = '/Preetham_HS_Resume.pdf';
const email = 'preetham.achar30@gmail.com';
const github = 'https://github.com/preetham-hs-2005';
const linkedin = 'https://www.linkedin.com/in/preetham-h-s-831a30299';

function Header({ mode, onTheme }: { mode: Mode; onTheme: () => void }) {
  const [open, setOpen] = useState(false);

  return <header className="site-header" onKeyDown={event => {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      event.currentTarget.querySelector<HTMLButtonElement>('.menu-toggle')?.focus();
    }
  }}>
    <div className="shell header-inner">
      <a className="brand" href="#top" onClick={() => setOpen(false)}><span aria-hidden="true">P<span>.</span></span> Preetham H S</a>
      <nav className={`main-nav${open ? ' is-open' : ''}`} id="main-nav" aria-label="Main navigation">
        {navLinks.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <button type="button" className="icon-button" onClick={onTheme} aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`}>
          {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <button type="button" className="icon-button menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(value => !value)} aria-expanded={open} aria-controls="main-nav">
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </div>
  </header>;
}

function Hero() {
  return <section className="hero" id="top" aria-labelledby="hero-title">
    <div className="shell hero-grid">
      <div className="hero-copy">
        <p className="availability"><span /> Open to AI/ML opportunities</p>
        <h1 id="hero-title">Preetham<br /><em>H S.</em></h1>
        <p className="hero-role">AI / ML Engineer</p>
        <p className="hero-description">I build LLM agents, computer vision models, and full-stack tools that put machine learning to work.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">Explore my work <ArrowDown size={18} /></a>
          <a className="button button-quiet" href={resume} download>Résumé <Download size={18} /></a>
        </div>
      </div>
      <div className="hero-art">
        <Suspense fallback={<div className="orbit-placeholder" aria-hidden="true" />}><OrbitScene /></Suspense>
      </div>
      <div className="hero-footer"><span><MapPin size={14} /> Bengaluru, India</span><a href="#work">Selected work <ArrowRight size={15} /></a></div>
    </div>
  </section>;
}

function SectionHeading({ label, title, id, children }: { label: string; title: string; id: string; children?: ReactNode }) {
  return <div className="section-heading">
    <div><p className="eyebrow">{label}</p><h2 id={id}>{title}</h2></div>
    {children && <p className="section-description">{children}</p>}
  </div>;
}

function Tags({ items }: { items: string[] }) {
  return <ul className="tags" role="list">{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

function tiltCard(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const card = event.currentTarget;
  const { left, top, width, height } = card.getBoundingClientRect();
  card.style.setProperty('--tilt-x', `${((event.clientY - top) / height - 0.5) * -13}deg`);
  card.style.setProperty('--tilt-y', `${((event.clientX - left) / width - 0.5) * 13}deg`);
}

function ProjectCard({ project }: { project: Project }) {
  const style = projectStyles[project.id];
  const Icon = style?.icon ?? MonitorCog;

  return <article className="project-card" id={project.id} aria-labelledby={`${project.id}-title`}>
    <div className="project-visual" data-color={style?.color ?? 'violet'} aria-hidden="true" onPointerMove={tiltCard} onPointerLeave={event => {
      event.currentTarget.style.removeProperty('--tilt-x');
      event.currentTarget.style.removeProperty('--tilt-y');
    }}>
      <div className="project-object"><span /><span /><div><Icon size={37} strokeWidth={1.4} /></div></div>
    </div>
    <div className="project-content">
      <p className="project-category">{project.category}</p>
      <h3 id={`${project.id}-title`}>{project.title}</h3>
      <p className="project-summary">{project.summary}</p>
      <p className="project-detail">{project.contribution}</p>
      <p className="project-result">{project.outcome}</p>
      <div className="project-footer">
        <Tags items={project.stack} />
        {(project.source || project.demo) && <div className="project-links">
          {project.source && <a href={project.source} target="_blank" rel="noopener noreferrer" aria-label={`Source code for ${project.title}`}><Github size={17} /> Source <ArrowUpRight size={14} /></a>}
          {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Live site for ${project.title}`}>Live site <ArrowUpRight size={14} /></a>}
        </div>}
      </div>
    </div>
  </article>;
}

function Work() {
  const [filter, setFilter] = useState<Filter>('All projects');
  useEffect(() => {
    const showLinkedProject = () => {
      const id = location.hash.slice(1);
      if (!projects.some(project => project.id === id) || document.getElementById(id)) return;
      setFilter('All projects');
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
    };
    window.addEventListener('hashchange', showLinkedProject);
    return () => window.removeEventListener('hashchange', showLinkedProject);
  }, []);
  const visibleProjects = projects.filter(project =>
    filter === 'All projects' || projectStyles[project.id]?.filter === filter);

  return <section className="section shell" id="work" aria-labelledby="work-title">
    <SectionHeading label="Portfolio" title="Selected work." id="work-title">Agentic systems, applied ML, and the products built around them.</SectionHeading>
    <div className="filter-bar">
      <div className="filters" role="group" aria-label="Filter projects">
        {filters.map(item => <button type="button" key={item} aria-pressed={item === filter} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <p role="status">{visibleProjects.length} projects</p>
    </div>
    <div className="project-grid">
      {visibleProjects.map(project => <ProjectCard key={project.id} project={project} />)}
    </div>
  </section>;
}

function Experience() {
  return <section className="section section-band" id="experience" aria-labelledby="experience-title">
    <div className="shell">
      <SectionHeading label="Experience" title="From model to product." id="experience-title">My work across agent orchestration, NLP, and full-stack delivery.</SectionHeading>
      <div className="timeline">
        {experience.map(item => <article key={item.company} className="timeline-entry">
          <div className="timeline-time"><span>{item.date}</span><span>{item.place}</span></div>
          <div><p className="company">{item.company}</p><h3>{item.role}</h3><p>{item.description}</p><Tags items={item.tags} /></div>
        </article>)}
      </div>
    </div>
  </section>;
}

function About() {
  return <section className="section shell about" id="about" aria-labelledby="about-title">
    <div className="about-photo"><img src="/preetham-portrait-2026.png" alt="Preetham H S" width="1099" height="1431" loading="lazy" /></div>
    <div>
      <SectionHeading label="About" title="Hi, I’m Preetham." id="about-title" />
      <p className="about-lead">I like working across the whole AI system, from evaluating a model to designing the interface people use.</p>
      <p>I’m studying Artificial Intelligence and Machine Learning at BNM Institute of Technology in Bengaluru. I graduate in 2027 and currently hold a 9.0/10 CGPA.</p>
      <a className="text-link" href={resume} download>Download résumé <Download size={16} /></a>
    </div>
  </section>;
}

function Skills() {
  return <section className="section section-band" id="skills" aria-labelledby="skills-title">
    <div className="shell">
      <SectionHeading label="Skills" title="Technical toolkit." id="skills-title" />
      <div className="skills-grid">{skillGroups.map(group => <article key={group.title}>
        <h3>{group.title}</h3><Tags items={group.items} />
      </article>)}</div>
    </div>
  </section>;
}

function Credentials() {
  return <section className="section shell" id="credentials" aria-labelledby="credentials-title">
    <SectionHeading label="Credentials" title="Certification & recognition." id="credentials-title" />
    <div className="credentials-grid">
      <div>
        <h3>Certifications & training</h3>
        <ul className="credential-list" role="list">
          {certifications.map(item => <li key={item.name}>
            <Award size={20} aria-hidden="true" />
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
  return <footer className="contact" id="contact" aria-labelledby="contact-title">
    <div className="shell">
      <p className="eyebrow">Contact</p>
      <h2 id="contact-title">Let’s work<br />together<span>.</span></h2>
      <a className="contact-email" href={`mailto:${email}`}><Mail size={19} /> {email} <ArrowUpRight size={18} /></a>
      <div className="footer-bottom">
        <div className="social-links">
          <a href={github} target="_blank" rel="noopener noreferrer"><Github size={17} /> GitHub</a>
          <a href={linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={17} /> LinkedIn</a>
          <a href={resume} download><Download size={17} /> Résumé</a>
        </div>
        <a className="back-top" href="#top">Back to top <ArrowUpRight size={16} /></a>
      </div>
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

  useEffect(() => {
    if (!location.hash) return;
    document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <Header mode={mode} onTheme={toggleTheme} />
    <main id="main" tabIndex={-1}><Hero /><Work /><Experience /><About /><Skills /><Credentials /></main>
    <Contact />
  </>;
}
