import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '@/lib/data';
import { Github, ArrowUpRight, ChevronLeft, ChevronRight, Cpu, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex];
  const Icon = activeProject.icon;

  const goNext = () => setActiveIndex((prev) => (prev + 1) % projects.length);
  const goPrev = () => setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);

  return (
    <section id="projects" className="py-24 px-6 relative overflow-hidden">
      {/* Ambient glow that changes color with active project */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full blur-[200px] pointer-events-none transition-all duration-700 opacity-15"
        style={{ background: activeProject.color }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-12 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase"
          >
            <Cpu className="w-4 h-4" />
            Engineering Portfolio
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold tracking-tighter"
          >
            FEATURED <span className="text-primary italic">SYSTEMS</span>
          </motion.h2>
        </div>

        {/* Horizontal Icon Rail */}
        <div className="flex items-center gap-3 mb-10">
          <button
            onClick={goPrev}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-muted-foreground hover:text-white transition-all shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex-1 relative">
            {/* Connector Line */}
            <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="flex items-center justify-between relative z-10">
              {projects.map((p, idx) => {
                const PIcon = p.icon;
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={p.id}
                    onClick={() => setActiveIndex(idx)}
                    className={cn(
                      "relative flex flex-col items-center gap-1.5 group select-none transition-all duration-300",
                      isActive ? "scale-110" : "opacity-50 hover:opacity-85"
                    )}
                  >
                    <div
                      className={cn(
                        "w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center border transition-all duration-300",
                        isActive
                          ? "bg-white/15 border-white/30 shadow-xl"
                          : "bg-white/5 border-white/5 hover:border-white/15"
                      )}
                      style={{
                        borderColor: isActive ? p.color : undefined,
                        boxShadow: isActive ? `0 0 25px ${p.color}30` : undefined,
                        color: isActive ? p.color : 'rgba(255,255,255,0.4)',
                      }}
                    >
                      <PIcon className="w-5 h-5 md:w-6 md:h-6" />
                    </div>

                    {/* Label visible on active */}
                    <span
                      className={cn(
                        "text-[9px] md:text-[10px] font-mono font-bold uppercase tracking-wider text-center leading-tight max-w-[80px] transition-all duration-300",
                        isActive ? "opacity-100 text-white" : "opacity-0 group-hover:opacity-60 text-muted-foreground"
                      )}
                    >
                      {p.title.split('—')[0].split('|')[0].trim().slice(0, 16)}
                    </span>

                    {/* Active beacon */}
                    {isActive && (
                      <span
                        className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full animate-ping"
                        style={{ background: p.color }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            onClick={goNext}
            className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-muted-foreground hover:text-white transition-all shrink-0"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Full-Width Project Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeProject.id}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="glass-card rounded-[2.5rem] border overflow-hidden relative"
            style={{ borderColor: `${activeProject.color}25` }}
          >
            {/* Color accent bar at top */}
            <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${activeProject.color}, transparent)` }} />

            <div className="p-8 md:p-10">
              {/* Top Row: Icon + Category + Badges + Counter */}
              <div className="flex flex-wrap items-center gap-4 mb-8">
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center border bg-white/5"
                  style={{ borderColor: `${activeProject.color}50`, color: activeProject.color }}
                >
                  <Icon size={28} />
                </div>

                <div className="flex-1">
                  <div className="text-xs font-mono font-bold uppercase tracking-widest mb-0.5" style={{ color: activeProject.color }}>
                    {activeProject.category}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-display font-bold text-white tracking-tight">
                    {activeProject.title}
                  </h3>
                </div>

                {/* Counter */}
                <div className="hidden sm:flex items-center gap-2 text-sm font-mono text-muted-foreground/60 select-none">
                  <span className="text-2xl font-display font-bold text-white/80">{String(activeIndex + 1).padStart(2, '0')}</span>
                  <span className="text-xs">/</span>
                  <span>{String(projects.length).padStart(2, '0')}</span>
                </div>
              </div>

              {/* Badges */}
              {activeProject.badges && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {activeProject.badges.map((b: string) => (
                    <span
                      key={b}
                      className="px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-widest border"
                      style={{
                        borderColor: `${activeProject.color}30`,
                        backgroundColor: `${activeProject.color}10`,
                        color: activeProject.color,
                      }}
                    >
                      {b}
                    </span>
                  ))}
                </div>
              )}

              {/* Description */}
              <p className="text-muted-foreground text-base leading-relaxed mb-8 max-w-3xl">
                {activeProject.description}
              </p>

              {/* Two Column: Features + Tech/Actions */}
              <div className="grid lg:grid-cols-5 gap-8">
                {/* Features */}
                <div className="lg:col-span-3 space-y-3">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground mb-3">
                    Architecture & Highlights
                  </div>
                  {activeProject.features.map((feat: string, idx: number) => (
                    <motion.div
                      key={feat}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.06 }}
                      className="p-3.5 rounded-xl bg-white/[0.03] border border-white/5 flex items-start gap-3 text-xs text-white/90 hover:bg-white/[0.06] hover:border-white/10 transition-all"
                    >
                      <span
                        className="w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-mono font-bold shrink-0 mt-0.5 border"
                        style={{
                          borderColor: `${activeProject.color}40`,
                          color: activeProject.color,
                          backgroundColor: `${activeProject.color}10`,
                        }}
                      >
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{feat}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Right Side Panel */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Tech Stack */}
                  <div>
                    <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground mb-3">
                      Tech Stack
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.tags.map((tag: string) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 rounded-xl text-xs font-mono border bg-white/[0.03] text-white/90 border-white/10"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Impact Metric */}
                  <div
                    className="p-5 rounded-2xl border text-center"
                    style={{
                      borderColor: `${activeProject.color}30`,
                      backgroundColor: `${activeProject.color}08`,
                    }}
                  >
                    <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1">
                      Impact Metric
                    </div>
                    <div className="text-lg font-display font-bold text-white">
                      {activeProject.impact}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2">
                    {activeProject.github && (
                      <a
                        href={activeProject.github}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/25 transition-all flex items-center justify-between text-sm font-medium text-white group"
                      >
                        <span className="flex items-center gap-2.5">
                          <Github className="w-4 h-4" />
                          View Source Code
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </a>
                    )}

                    {(activeProject as any).url && (
                      <a
                        href={(activeProject as any).url}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full p-3.5 rounded-xl bg-primary/10 border border-primary/20 hover:border-primary/40 transition-all flex items-center justify-between text-sm font-medium text-primary group"
                      >
                        <span className="flex items-center gap-2.5">
                          <Sparkles className="w-4 h-4" />
                          Visit Live
                        </span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
