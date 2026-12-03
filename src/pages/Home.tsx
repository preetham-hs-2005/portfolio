import { useEffect, useState } from 'react';
import {
  ArrowDown, ArrowUpRight, ChevronDown, Download, FileSearch, FileText, FolderOpen, Github, Linkedin,
  MapPin, Menu, Moon, Sun, X,
} from 'lucide-react';
import {
  achievements, additionalProjects, certifications, experience,
  featuredProject, selectedProjects, skillGroups, type Project,
} from '@/lib/data';

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

type Mode = 'light' | 'dark';

function OpeningAnimation({ onFinish }: { onFinish: () => void }) {
  return <div className="intro-screen" aria-label="Opening animation">
    <div className="intro-top"><span>P / AI</span><span>PORTFOLIO · 2026</span></div>
    <div className="intro-center"><span className="intro-kicker">BUILDING WHAT COMES NEXT</span><strong>PREETHAM<br /><em>H S.</em></strong><span className="intro-role">AI / ML ENGINEER</span></div>
    <div className="intro-bottom"><span className="intro-progress" /><span>IDEAS INTO INTELLIGENCE</span></div>
    <button className="intro-skip" type="button" onClick={onFinish}>Skip intro</button>
  </div>;
}

function Header({ mode, onToggleTheme }: { mode: Mode; onToggleTheme: () => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const resolvedDark = mode === 'dark';

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="wordmark" href="#top" aria-label="Preetham H S, back to top">
          <span className="wordmark-mark" aria-hidden="true">P.</span>
          <span>PREETHAM H S</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button theme-toggle" type="button" onClick={onToggleTheme}
            aria-label={`Switch to ${resolvedDark ? 'light' : 'dark'} mode`} title={`Switch to ${resolvedDark ? 'light' : 'dark'} mode`}>
            {resolvedDark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          <a className="header-contact" href="mailto:preetham.achar30@gmail.com">Let's talk <ArrowUpRight size={15} /></a>
          <button className="icon-button menu-toggle" type="button" onClick={() => setMenuOpen(open => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="mobile-nav" id="mobile-navigation" aria-label="Mobile navigation">
          {navLinks.map(link => <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<ArrowUpRight size={16} /></a>)}
        </nav>
      )}
    </header>
  );
}

function SectionHeading({ index, eyebrow, title, description, id }: { index: string; eyebrow: string; title: string; description?: string; id: string }) {
  return (
    <div className="section-heading" data-reveal>
      <div className="section-meta"><span>{index} / 06</span><span>{eyebrow}</span></div>
      <div className="section-heading-main"><h2 id={id}>{title}</h2>{description && <p>{description}</p>}</div>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero-inner">
        <div className="hero-intro"><span className="availability-dot" /> OPEN TO AI/ML OPPORTUNITIES <span className="hero-intro-end">BENGALURU, INDIA · 2026</span></div>
        <div className="hero-stage">
          <div className="hero-orbit" aria-hidden="true">
            <span className="orbit-ring orbit-ring-one" /><span className="orbit-ring orbit-ring-two" />
            <span className="orbit-core">P / AI</span><span className="orbit-label orbit-label-top">THINK</span><span className="orbit-label orbit-label-bottom">BUILD</span>
          </div>
          <h1 id="hero-title"><span className="hero-line"><span>IDEAS INTO</span></span><span className="hero-line"><span className="hero-outline">INTELLIGENCE.</span></span><span className="hero-line"><span>AI INTO <em>ACTION.</em></span></span></h1>
        </div>
        <div className="hero-lower">
          <div className="hero-identity">
            <div className="portrait-frame"><img src="/preetham-portrait-2026.png" alt="Portrait of Preetham H S" width="1099" height="1431" fetchPriority="high" /></div>
            <div><span className="identity-label">HI, I'M PREETHAM H S</span><p>I build LLM agents, NLP pipelines, and computer vision models, from local Windows tools to cloud applications.</p></div>
          </div>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <ArrowUpRight size={18} /></a><a className="button button-outline" href="/Preetham_HS_Resume.pdf" download>Download latest résumé <Download size={17} /></a></div>
        </div>
        <div className="hero-baseline"><span>AI/ML ENGINEER · BUILDER · PROBLEM SOLVER</span><a href="#work">SCROLL TO EXPLORE <ArrowDown size={15} /></a></div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ['AGENTIC AI', 'COMPUTER VISION', 'FULL-STACK SYSTEMS', 'REAL-WORLD IMPACT'];
  return <div className="marquee" aria-label={words.join(', ')}><div className="marquee-track" aria-hidden="true">{[0, 1].map(copy => <div className="marquee-set" key={copy}>{words.map(word => <span key={word}>{word}<b>✳</b></span>)}</div>)}</div></div>;
}

function ProjectLinks({ project }: { project: Project }) {
  if (!project.source && !project.demo) return null;

  return <div className="project-links">
    {project.source && <a href={project.source} target="_blank" rel="noopener noreferrer" aria-label={`View source for ${project.title}`}>Source <ArrowUpRight size={15} /></a>}
    {project.demo && <a href={project.demo} target="_blank" rel="noopener noreferrer" aria-label={`Open live demo for ${project.title}`}>Live site <ArrowUpRight size={15} /></a>}
  </div>;
}

function ProjectStack({ stack }: { stack: Project['stack'] }) {
  return <ul className="tag-list project-stack" aria-label="Technologies used">
    {stack.map(item => <li key={item}><span>{item}</span></li>)}
  </ul>;
}

function FeaturedProject() {
  const project = featuredProject;

  return <article className="project-feature" id={project.id} data-reveal>
    <div className="project-feature-copy">
      <p className="project-category">{project.category}</p>
      <h3>{project.title}</h3>
      <p className="project-summary">{project.summary}</p>
      <p className="project-contribution">{project.contribution} {project.outcome}</p>
      <ProjectStack stack={project.stack} />
    </div>
    <div className="project-feature-workflow">
      <p className="project-workflow-label">Example workflow</p>
      <ol>
        <li><FileSearch size={19} aria-hidden="true" /> Find project notes</li>
        <li><FolderOpen size={19} aria-hidden="true" /> Read selected files</li>
        <li><FileText size={19} aria-hidden="true" /> Draft a meeting brief</li>
      </ol>
      <p className="project-metric"><strong>221</strong><span>automated regression tests</span></p>
    </div>
  </article>;
}

function ProjectCard({ project }: { project: (typeof selectedProjects)[number] }) {
  return <article className="project-card" id={project.id} data-reveal>
    <div className="project-card-highlight">
      <p className="project-category">{project.category}</p>
      <p className="project-metric"><strong>{project.highlight.value}</strong><span>{project.highlight.label}</span></p>
    </div>
    <div className="project-card-copy">
      <h3>{project.title}</h3>
      <p className="project-summary">{project.summary}</p>
      <p className="project-contribution">{project.contribution} {project.outcome}</p>
      <div className="project-card-footer">
        <ProjectStack stack={project.stack} />
        <ProjectLinks project={project} />
      </div>
    </div>
  </article>;
}

function AdditionalProject({ project }: { project: Project }) {
  return <article className="project-row" id={project.id}>
    <div>
      <p className="project-category">{project.category}</p>
      <h4>{project.title}</h4>
      <p className="project-summary">{project.summary}</p>
    </div>
    <ProjectLinks project={project} />
    <details>
      <summary>Technical details <ChevronDown size={16} aria-hidden="true" /></summary>
      <p className="project-contribution">{project.contribution} {project.outcome}</p>
      <ProjectStack stack={project.stack} />
    </details>
  </article>;
}

function Work() {
  return <section className="section work-section" id="work" aria-labelledby="work-heading">
    <div className="container">
      <SectionHeading id="work-heading" index="01" eyebrow="Portfolio" title="Selected projects." />
      <FeaturedProject />
      <div className="project-grid">
        {selectedProjects.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
      <div className="project-archive">
        <h3>More projects</h3>
        {additionalProjects.map(project => <AdditionalProject key={project.id} project={project} />)}
      </div>
    </div>
  </section>;
}

function Experience() {
  return <section className="section" id="experience" aria-labelledby="experience-heading"><div className="container">
    <SectionHeading id="experience-heading" index="02" eyebrow="Experience" title="Learning by building." description="From production-facing AI workflows to model development and full-stack delivery." />
    <div className="experience-list">{experience.map((item, index) => <article className="experience-row" data-reveal key={item.company}>
      <div className="experience-index">{String(index + 1).padStart(2, '0')}</div>
      <div className="experience-title"><h3>{item.role}</h3><p>{item.company} · {item.place}</p></div>
      <div className="experience-detail"><time>{item.date}</time><p>{item.description}</p><div className="tag-list">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
    </article>)}</div>
  </div></section>;
}

function About() {
  return <section className="section about-section" id="about" aria-labelledby="about-heading"><div className="container">
    <SectionHeading id="about-heading" index="03" eyebrow="About" title="Curious about the whole system." />
    <div className="about-grid" data-reveal>
      <div className="about-statement"><p>I like the point where research becomes something a person can actually use.</p><span className="accent-line" /></div>
      <div className="about-detail"><p>My work spans LLM agents, machine learning, vision, backend engineering, and product interfaces. I care about the details that make a system reliable: clear workflows, useful evaluation, and thoughtful human control.</p><p>I'm in my seventh semester studying Artificial Intelligence and Machine Learning at BNM Institute of Technology in Bengaluru. I graduate in 2027 and currently hold a 9.0/10 CGPA.</p><a className="text-link" href="mailto:preetham.achar30@gmail.com">Start a conversation <ArrowUpRight size={17} /></a></div>
    </div>
    <div className="education-strip"><span>EDUCATION</span><strong>B.E. Artificial Intelligence & Machine Learning</strong><span>BNM Institute of Technology · 2023—2027</span></div>
  </div></section>;
}

function Skills() {
  return <section className="section skills-section" id="skills" aria-labelledby="skills-heading"><div className="container">
    <SectionHeading id="skills-heading" index="04" eyebrow="Technical skills" title="My working toolkit." description="Six disciplines from my resume, covering the path from models and data to APIs and deployment." />
    <div className="skills-index">{skillGroups.map((group, index) => <div className="skill-row" data-reveal key={group.title}>
      <span className="skill-number">{String(index + 1).padStart(2, '0')}</span>
      <h3>{group.title}</h3>
      <ul aria-label={`${group.title} skills`}>{group.items.map(item => <li key={item}>{item}</li>)}</ul>
    </div>)}</div>
  </div></section>;
}

function Credentials() {
  return <section className="section credentials-section" id="credentials" aria-labelledby="credentials-heading"><div className="container">
    <SectionHeading id="credentials-heading" index="05" eyebrow="Beyond the projects" title="Recognition & learning." description="Hackathons, technical training, and the habit of continuing to learn." />
    <div className="credentials-grid" data-reveal>
      <div><h3 className="list-label">Achievements</h3><div className="credential-list">{achievements.map(item => <div className="credential-row" key={item.name}><strong>{item.name}</strong><span>{item.detail}</span></div>)}</div></div>
      <div><h3 className="list-label">Certifications & training</h3><div className="credential-list">{certifications.map(item => <div className="credential-row" key={item.name}><strong>{item.name}</strong><span>{item.issuer}</span></div>)}</div><p className="credential-note">Credentials listed on the resume; verification links are not available here.</p></div>
    </div>
  </div></section>;
}

function Contact() {
  return <section className="section contact-section" id="contact" aria-labelledby="contact-heading"><div className="container">
    <SectionHeading id="contact-heading" index="06" eyebrow="Get in touch" title="Let's make something matter." />
    <div className="contact-grid" data-reveal><div><p>I'm open to AI/ML opportunities and conversations about useful, ambitious products. If my work resonates with you, I'd love to hear what you're building.</p><div className="contact-location"><MapPin size={16} /> Bengaluru, India</div></div><div className="contact-actions"><a className="contact-email" href="mailto:preetham.achar30@gmail.com">preetham.achar30@gmail.com <ArrowUpRight size={25} /></a><div className="contact-links"><a href="https://github.com/preetham-hs-2005" target="_blank" rel="noopener noreferrer"><Github size={18} /> GitHub</a><a href="https://www.linkedin.com/in/preetham-h-s-831a30299" target="_blank" rel="noopener noreferrer"><Linkedin size={18} /> LinkedIn</a><a href="/Preetham_HS_Resume.pdf" download><Download size={18} /> Download latest résumé</a></div></div></div>
  </div></section>;
}

function Footer() {
  return <footer className="site-footer"><div className="container footer-inner"><span>© {new Date().getFullYear()} Preetham H S</span><span>Designed and built with intention.</span><a href="#top">Back to top <ArrowUpRight size={15} /></a></div></footer>;
}

export default function Home({ initialMode }: { initialMode: Mode }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [showIntro, setShowIntro] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    if (!showIntro) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => setShowIntro(false), 1900);
    return () => { window.clearTimeout(timer); document.body.style.overflow = previousOverflow; };
  }, [showIntro]);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progress = document.querySelector<HTMLElement>('.scroll-progress');
    const updateProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });

    let observer: IntersectionObserver | undefined;
    if (!reducedMotion && 'IntersectionObserver' in window) {
      document.body.classList.add('motion-ready');
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer?.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px 32px 0px' });
      document.querySelectorAll('[data-reveal]').forEach(element => observer?.observe(element));
    }
    return () => { observer?.disconnect(); document.body.classList.remove('motion-ready'); window.removeEventListener('scroll', updateProgress); };
  }, []);

  const toggleTheme = () => {
    const next = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem('portfolio-theme', next);
  };

  return <>
    {showIntro && <OpeningAnimation onFinish={() => setShowIntro(false)} />}
    <a className="skip-link" href="#main">Skip to content</a>
    <div className="scroll-progress" aria-hidden="true" />
    <Header mode={mode} onToggleTheme={toggleTheme} />
    <main id="main"><Hero /><Marquee /><Work /><Experience /><About /><Skills /><Credentials /><Contact /></main>
    <Footer />
  </>;
}
