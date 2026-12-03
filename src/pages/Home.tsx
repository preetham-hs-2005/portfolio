import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, AudioLines, Download, Eye, FileSearch, Flag,
  Github, HeartHandshake, Linkedin, Mic, MonitorCog, Moon, ScanLine, Sun,
} from 'lucide-react';
import { achievements, certifications, experience, projects, skillGroups, type Project } from '@/lib/data';

type Mode = 'light' | 'dark';

const resume = '/Preetham_HS_Resume.pdf';
const email = 'preetham.achar30@gmail.com';
const github = 'https://github.com/preetham-hs-2005';
const linkedin = 'https://www.linkedin.com/in/preetham-h-s-831a30299';

const navLinks = [
  ['Projects', '#work'], ['Experience', '#experience'], ['About', '#about'],
  ['Skills', '#skills'], ['Credentials', '#credentials'], ['Contact', '#contact'],
];

const projectDisplay: Partial<Record<string, { label: string; icon: LucideIcon; color: string }>> = {
  apie: { label: 'Desktop AI', icon: MonitorCog, color: 'yellow' },
  'village-health': { label: 'Village Health', icon: Mic, color: 'pink' },
  'document-intelligence': { label: 'Document AI', icon: FileSearch, color: 'mint' },
  'audio-denoiser': { label: 'Audio Denoiser', icon: AudioLines, color: 'peach' },
  'gaze-estimation': { label: 'Gaze Tracking', icon: Eye, color: 'mint' },
  'f1-prediction': { label: 'F1 League', icon: Flag, color: 'peach' },
  'mental-wellness': { label: 'Mental Wellness', icon: HeartHandshake, color: 'pink' },
  'thermal-rgb': { label: 'Wound Masks', icon: ScanLine, color: 'yellow' },
};

function Sidebar({ mode, onTheme }: { mode: Mode; onTheme: () => void }) {
  return <header className="sidebar">
    <div className="identity">
      <a href="#work" className="portrait-link" aria-label="Preetham H S, projects">
        <img src="/preetham-portrait-2026.png" alt="" width="1099" height="1431" />
      </a>
      <div><p className="name">Preetham H S</p><p className="role">AI / ML Engineer</p></div>
    </div>
    <div className="sidebar-main">
      <p className="availability"><span /> Open to AI/ML opportunities</p>
      <nav aria-label="Portfolio navigation">
        {navLinks.map(([label, href]) => <a key={href} href={href}>{label}<ArrowRight size={15} aria-hidden="true" /></a>)}
      </nav>
      <div className="sidebar-actions">
        <a href={resume} download><Download size={17} /> Résumé</a>
        <button type="button" aria-label={`Switch to ${mode === 'dark' ? 'light' : 'dark'} mode`} onClick={onTheme}>
          {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </div>
  </header>;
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

function Explorer() {
  const [activeId, setActiveId] = useState(() =>
    projects.find(project => `#${project.id}` === location.hash)?.id ?? projects[0].id);
  const [angle, setAngle] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 24);
  const active = projects.find(project => project.id === activeId) ?? projects[0];

  return <section className="work" id="work" aria-labelledby="work-title">
    <div className="work-heading">
      <h1 id="work-title">Project explorer</h1>
      <p>{projects.length} projects across applied AI, computer vision, and web products.</p>
    </div>
    <div className="explorer">
      <div className="board">
        <div className="board-heading">
          <p>Select a project</p>
          <label>View angle <input type="range" min="0" max="36" value={angle} onChange={event => setAngle(Number(event.target.value))} /><output>{angle}°</output></label>
        </div>
        <div className="board-stage">
          <div className="board-grid" style={{ transform: `rotateX(${angle}deg)` }} role="group" aria-label="Projects">
            {projects.map(project => {
              const display = projectDisplay[project.id];
              const Icon = display?.icon ?? MonitorCog;
              return <button
                type="button"
                key={project.id}
                className="project-tile"
                data-color={display?.color ?? 'yellow'}
                aria-label={project.title}
                aria-pressed={active.id === project.id}
                aria-controls="selected-project"
                onClick={() => setActiveId(project.id)}
              >
                <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                <span>{display?.label ?? project.title}</span>
                <ArrowUpRight className="tile-arrow" size={14} aria-hidden="true" />
              </button>;
            })}
          </div>
        </div>
      </div>
      <aside className="project-focus" id="selected-project" aria-label="Selected project">
        <div aria-live="polite">
          <div key={active.id} className="focus-content"><p className="category">{active.category}</p>
          <h2>{active.title}</h2>
          <p className="focus-result">{active.outcome}</p></div>
        </div>
        <a className="project-jump" href={`#${active.id}`}>Read project details <ArrowDown size={17} /></a>
      </aside>
    </div>
    <div className="project-list">
      <h2>Project details</h2>
      {projects.map(project => <article key={project.id} id={project.id} className="project-row" aria-labelledby={`${project.id}-title`}>
        <div><p className="category">{project.category}</p><h3 id={`${project.id}-title`}>{project.title}</h3></div>
        <div className="project-description">
          <p className="summary">{project.summary}</p>
          <p>{project.contribution}</p>
          <p className="result">{project.outcome}</p>
          <Tags items={project.stack} />
          <ProjectLinks project={project} />
        </div>
      </article>)}
    </div>
  </section>;
}

function Experience() {
  return <section className="content-section" id="experience" aria-labelledby="experience-title">
    <h2 id="experience-title">Experience</h2>
    {experience.map(item => <article className="experience-row" key={item.company}>
      <div><p className="category">{item.date}</p><p>{item.place}</p></div>
      <div><p className="company">{item.company}</p><h3>{item.role}</h3><p>{item.description}</p><Tags items={item.tags} /></div>
    </article>)}
  </section>;
}

function About() {
  return <section className="content-section about" id="about" aria-labelledby="about-title">
    <h2 id="about-title">About</h2>
    <div>
      <p>I work across the stack, from evaluating machine learning models to building interfaces people can use.</p>
      <p>I’m studying Artificial Intelligence and Machine Learning at BNM Institute of Technology in Bengaluru. I graduate in 2027 and currently hold a 9.0/10 CGPA.</p>
    </div>
  </section>;
}

function Skills() {
  return <section className="content-section" id="skills" aria-labelledby="skills-title">
    <h2 id="skills-title">Skills</h2>
    <div className="skills-grid">{skillGroups.map(group => <article key={group.title}>
      <h3>{group.title}</h3><Tags items={group.items} />
    </article>)}</div>
  </section>;
}

function Credentials() {
  return <section className="content-section" id="credentials" aria-labelledby="credentials-title">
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
  return <footer className="content-section contact" id="contact" aria-labelledby="contact-title">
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
    <div className="workspace">
      <Sidebar mode={mode} onTheme={toggleTheme} />
      <div className="workspace-body">
        <main id="main" tabIndex={-1}><Explorer /><Experience /><About /><Skills /><Credentials /></main>
        <Contact />
      </div>
    </div>
  </>;
}
