import React from 'react';
import { motion } from 'framer-motion';
import { projects } from '@/lib/data';
import { Cpu, Github, ExternalLink } from 'lucide-react';
import { Button } from '@blinkdotnew/ui';
import { cn } from '@/lib/utils';

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs"
            >
              <Cpu className="w-4 h-4" />
              Portfolio Highlights
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-bold tracking-tighter"
            >
              FEATURED <span className="text-primary italic">SYSTEMS</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-muted-foreground max-w-sm text-sm"
          >
            A collection of engineering projects across AI systems, real-time systems, generative AI, computer vision, and healthcare innovation.
          </motion.p>
        </div>
        
        {/* Top banner removed - status is shown as badges on the Thermal project */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project, index }: { project: any; index: number }) => {
  const Icon = project.icon;

  return (
    <motion.div
      id={project.id}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={cn(
        "group relative glass-card p-8 rounded-[2rem] overflow-hidden flex flex-col gap-6",
        project.isFlagship && "md:col-span-2 md:flex-row items-center border-primary/20"
      )}
    >
      {/* Background Accent */}
      <div 
        className="absolute top-0 right-0 w-64 h-64 blur-[100px] opacity-10 transition-opacity group-hover:opacity-20 pointer-events-none"
        style={{ background: project.color }}
      />

      <div className={cn("flex flex-col gap-6 flex-1", project.isFlagship && "md:pr-8")}>
        <div className="flex items-center justify-between">
          <div 
            className="w-14 h-14 rounded-2xl flex items-center justify-center glass border border-white/10 group-hover:neon-border transition-all duration-500"
            style={{ color: project.color }}
          >
            <Icon size={28} />
          </div>
          {project.isFlagship && (
            <span className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest">
              Flagship Project
            </span>
          )}
        </div>

        <div className="space-y-3">
          <div className="text-[10px] font-bold uppercase tracking-widest text-primary/80">
            {project.category}
          </div>
          <h3 className="text-2xl md:text-3xl font-display font-bold group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          {project.badges && (
            <div className="flex gap-2 mt-2">
              {project.badges.map((b: string) => (
                <span key={b} className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-primary/10 text-primary border border-primary/20">
                  {b}
                </span>
              ))}
            </div>
          )}
          <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag: string) => (
            <span key={tag} className="px-3 py-1 rounded-lg bg-white/5 border border-white/5 text-[10px] font-mono text-muted-foreground/70">
              {tag}
            </span>
          ))}
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 mt-2">
          {project.features.map((feature: string) => (
            <li key={feature} className="flex items-center gap-2 text-xs text-muted-foreground/80">
              <div className="w-1 h-1 rounded-full bg-primary" />
              {feature}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3 mt-auto pt-6 border-t border-white/5">
          {project.url && (
            <Button variant="ghost" size="sm" asChild className="gap-2 text-xs hover:bg-white/5">
              <a href={project.url} target="_blank" rel="noreferrer">
                <ExternalLink className="w-4 h-4" />
                Visit
              </a>
            </Button>
          )}

          {project.github ? (
            <Button variant="ghost" size="sm" asChild className="gap-2 text-xs hover:bg-white/5">
              <a href={project.github} target="_blank" rel="noreferrer">
                <Github className="w-4 h-4" />
                View Source
              </a>
            </Button>
          ) : (
            !project.url && <div className="text-xs text-muted-foreground/60">No public source available</div>
          )}
        </div>
      </div>

      {/* Card Image / Viz Area */}
      <div className={cn(
        "relative w-full min-h-[190px] md:min-h-[220px] md:w-1/3 rounded-2xl glass border border-white/5 overflow-hidden flex items-center justify-center group-hover:border-primary/20 transition-all",
        !project.isFlagship && "md:w-full md:min-h-[180px]"
      )}>
        <div 
          className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity"
          style={{ background: `radial-gradient(circle at center, ${project.color}, transparent)` }}
        />
        <div className="relative z-10 flex flex-col items-center gap-3 px-6 text-center">
          <Icon className="w-10 h-10 opacity-25 group-hover:opacity-60 group-hover:scale-110 transition-all duration-500" style={{ color: project.color }} />
          <div className="flex flex-col items-center gap-1">
            <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground/50">Impact Metric</span>
            <span className="text-sm font-display font-bold text-white/80 leading-tight">{project.impact}</span>
          </div>
        </div>
        
        {/* Animated Scan Line */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent h-1/2 w-full animate-scan-line pointer-events-none" />
      </div>
    </motion.div>
  );
};

export default Projects;
