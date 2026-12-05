import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown, ArrowUpRight, Download, Github, Linkedin,
  MapPin, Menu, Moon, Sun, X,
} from 'lucide-react';
import { achievements, certifications, experience, projects, skillGroups, type Project } from '@/lib/data';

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

function Work() {
  const findLinkedProject = () => projects.find(project => `#${project.id}` === window.location.hash);
  const [selected, setSelected] = useState<Project | undefined>(findLinkedProject);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<string | null>(null);

  useEffect(() => {
    const followLink = () => setSelected(findLinkedProject());
    window.addEventListener('hashchange', followLink);
    return () => window.removeEventListener('hashchange', followLink);
  }, []);

  useEffect(() => {
    if (selected && !dialog.current?.open) dialog.current?.showModal();
    if (!selected && dialog.current?.open) dialog.current.close();
  }, [selected]);

  function closeProject() {
    if (opener.current === selected?.id) {
      opener.current = null;
      window.history.back();
    } else {
      window.history.replaceState(window.history.state, '', '#work');
      setSelected(undefined);
      document.getElementById('work')?.scrollIntoView();
    }
  }

  return (
    <section className="section work-section" id="work" aria-labelledby="work-heading">
      <div className="container">
        <header className="gallery-heading">
          <h2 id="work-heading">Selected <em>projects.</em></h2>
          <span>{projects.length} projects</span>
        </header>
        <div className="project-gallery">
          {projects.map(project => (
            <article key={project.id} className="gallery-card">
              <div className="gallery-cover">
                <img src={`/projects/${project.id}.webp`} alt="" loading="lazy" width="512" height="384" />
                <span className="gallery-arrow" aria-hidden="true"><ArrowUpRight size={21} /></span>
              </div>
              <p className="gallery-category">{project.category}</p>
              <h3><a href={`#${project.id}`} aria-haspopup="dialog" onClick={() => { opener.current = project.id; }}>{project.title}</a></h3>
              <p className="gallery-summary">{project.summary}</p>
            </article>
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="project-dialog" aria-labelledby="project-dialog-title"
        onCancel={event => { event.preventDefault(); closeProject(); }}
        onClick={event => { if (event.target === event.currentTarget) closeProject(); }}>
        {selected && <div className="project-sheet">
          <div className="sheet-cover">
            <img src={`/projects/${selected.id}.webp`} alt="" />
            <button type="button" className="sheet-close" onClick={closeProject} autoFocus aria-label="Close project"><X size={21} /></button>
          </div>
          <div className="sheet-body">
            <p className="gallery-category">{selected.category}</p>
            <h2 id="project-dialog-title">{selected.title}</h2>
            <p className="sheet-intro">{selected.summary}</p>
            <h3>Implementation</h3><p>{selected.contribution}</p>
            <h3>Outcome</h3><p>{selected.outcome}</p>
            <div className="tag-list" aria-label="Technologies used">{selected.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
            {(selected.source || selected.demo) && <div className="sheet-links">
              {selected.source && <a href={selected.source} target="_blank" rel="noopener noreferrer"><Github size={16} /> Source code</a>}
              {selected.demo && <a href={selected.demo} target="_blank" rel="noopener noreferrer">Live site <ArrowUpRight size={16} /></a>}
            </div>}
          </div>
        </div>}
      </dialog>
    </section>
  );
}

function Experience() {
  return <section className="section" id="experience" aria-labelledby="experience-heading"><div className="container">
    <SectionHeading id="experience-heading" index="02" eyebrow="Experience" title="Learning by building." description="From production-facing AI workflows to model development and full-stack delivery." />
    <div className="experience-list">{experience.map((item, index) => <article className="experience-row" data-reveal key={item.company}>
      <div className="experience-index">{String(index + 1).padStart(2, '0')}</div>
      <div className="experience-title"><h3>{item.role}</h3><p>{item.company} · {item.place}</p></div>
      <div className="experience-detail"><time>{item.date}</time><p>{item.description}</p>
        {item.highlights && <ul className="experience-highlights">{item.highlights.map(point => <li key={point}>{point}</li>)}</ul>}
        <div className="tag-list">{item.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>
    </article>)}</div>
  </div></section>;
}

function About() {
  return <section className="section about-section" id="about" aria-labelledby="about-heading"><div className="container">
    <SectionHeading id="about-heading" index="03" eyebrow="About" title="Curious about the whole system." />
    <div className="about-grid" data-reveal>
      <div className="about-statement"><p>I like the point where research becomes something a person can actually use.</p><span className="accent-line" /></div>
      <div className="about-detail"><p>My work spans LLM agents, machine learning, vision, backend engineering, and product interfaces. I care about the details that make a system reliable: clear workflows, useful evaluation, and thoughtful human control.</p><p>I'm in the eighth semester of my B.E. in Artificial Intelligence and Machine Learning at BNM Institute of Technology in Bengaluru. My current CGPA is 8.9/10, and I expect to graduate in 2027.</p><a className="text-link" href="mailto:preetham.achar30@gmail.com">Start a conversation <ArrowUpRight size={17} /></a></div>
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
      <div>
        <h3 className="list-label">Certifications &amp; training</h3>
        <div className="credential-list">{certifications.map(item => (
          <div className="credential-row" key={item.name}>
            <div className="credential-name"><strong>{item.name}</strong>
              {item.url && <div><a className="badge-link" href={item.url} target="_blank" rel="noopener noreferrer">View credential <ArrowUpRight size={14} /></a></div>}
            </div>
            <span>{item.issuer}</span>
          </div>
        ))}</div>
      </div>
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
