import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { skills } from '@/lib/data';
import { 
  Zap, Layout, Server, Cloud, Brain, Cpu, Database, Settings, Layers, Code2
} from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  { id: 'agentic', name: 'Agentic AI & LLM', icon: Brain, color: '#A855F7' },
  { id: 'aiml', name: 'AI / Deep Learning', icon: Zap, color: '#7B61FF' },
  { id: 'dataEngineering', name: 'Data Engineering', icon: Layers, color: '#38BDF8' },
  { id: 'backend', name: 'Backend & APIs', icon: Server, color: '#FF1E56' },
  { id: 'database', name: 'Databases', icon: Database, color: '#4ADE80' },
  { id: 'devops', name: 'DevOps & Deployment', icon: Settings, color: '#FACC15' },
  { id: 'cloud', name: 'Cloud & Infrastructure', icon: Cloud, color: '#FFB86C' },
  { id: 'programming', name: 'Languages & Core', icon: Cpu, color: '#00D4FF' },
];

export const Skills = () => {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  return (
    <section id="skills" className="py-24 px-6 relative bg-black/20 overflow-hidden">
      {/* Ambient background */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/[0.03] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent/[0.03] rounded-full blur-[120px] pointer-events-none" />
      
      {/* Grid pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px'
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs"
          >
            <Zap className="w-4 h-4 fill-primary" />
            Core Competencies
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-bold tracking-tighter"
          >
            TECHNICAL <span className="text-primary italic">RADAR</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-muted-foreground max-w-lg"
          >
            A specialized toolkit focused on building high-performance backend architectures and state-of-the-art AI systems.
          </motion.p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categories.map((category, catIdx) => {
            const CatIcon = category.icon;
            const catSkills = (skills as any)[category.id] || [];
            const isHovered = hoveredCategory === category.id;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: catIdx * 0.08 }}
                onMouseEnter={() => setHoveredCategory(category.id)}
                onMouseLeave={() => setHoveredCategory(null)}
                className={cn(
                  "relative group rounded-[1.75rem] transition-all duration-500",
                  (category.id === 'agentic' || category.id === 'aiml') && 'lg:col-span-2'
                )}
              >
                {/* Gradient border glow on hover */}
                <div 
                  className="absolute -inset-[1px] rounded-[1.75rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${category.color}30, transparent 40%, transparent 60%, ${category.color}20)`,
                  }}
                />

                <div className="relative bg-white/[0.02] backdrop-blur-sm border border-white/[0.06] group-hover:border-transparent rounded-[1.75rem] p-7 transition-all duration-500 h-full flex flex-col">
                  
                  {/* Top glow line */}
                  <div 
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-[1px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                    style={{ background: `linear-gradient(90deg, transparent, ${category.color}, transparent)` }}
                  />

                  {/* Category header */}
                  <div className="flex items-center gap-3.5 mb-7">
                    <motion.div
                      whileHover={{ rotate: 8, scale: 1.05 }}
                      className="w-11 h-11 rounded-xl flex items-center justify-center border transition-all duration-300"
                      style={{ 
                        color: category.color,
                        borderColor: isHovered ? `${category.color}40` : 'rgba(255,255,255,0.06)',
                        backgroundColor: isHovered ? `${category.color}08` : 'rgba(255,255,255,0.02)',
                        boxShadow: isHovered ? `0 0 20px ${category.color}12` : 'none'
                      }}
                    >
                      <CatIcon className="w-5 h-5" />
                    </motion.div>
                    <h3 className="text-base font-display font-bold text-white tracking-wide uppercase">
                      {category.name}
                    </h3>
                  </div>

                  {/* Skill chips */}
                  <div className={cn(
                    "flex flex-wrap gap-2.5",
                    category.id === 'aiml' && 'lg:gap-3'
                  )}>
                    {catSkills.map((skill: string, skillIdx: number) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.85, y: 8 }}
                        whileInView={{ opacity: 1, scale: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 0.35, 
                          delay: catIdx * 0.06 + skillIdx * 0.04,
                          ease: [0.16, 1, 0.3, 1]
                        }}
                        whileHover={{ 
                          scale: 1.06,
                          y: -2,
                        }}
                        className="relative px-4 py-2 rounded-xl text-sm font-medium cursor-default transition-all duration-300 border select-none"
                        style={{
                          color: 'rgba(255,255,255,0.85)',
                          borderColor: 'rgba(255,255,255,0.06)',
                          backgroundColor: 'rgba(255,255,255,0.03)',
                        }}
                        onMouseEnter={(e) => {
                          const el = e.currentTarget;
                          el.style.borderColor = `${category.color}50`;
                          el.style.backgroundColor = `${category.color}10`;
                          el.style.color = '#ffffff';
                          el.style.boxShadow = `0 4px 20px -4px ${category.color}25, 0 0 0 1px ${category.color}15`;
                        }}
                        onMouseLeave={(e) => {
                          const el = e.currentTarget;
                          el.style.borderColor = 'rgba(255,255,255,0.06)';
                          el.style.backgroundColor = 'rgba(255,255,255,0.03)';
                          el.style.color = 'rgba(255,255,255,0.85)';
                          el.style.boxShadow = 'none';
                        }}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>

                  {/* Bottom glow */}
                  <div className="absolute bottom-0 left-0 right-0 h-12 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-b-[1.75rem] overflow-hidden">
                    <div 
                      className="absolute inset-0" 
                      style={{ background: `linear-gradient(to top, ${category.color}06, transparent)` }} 
                    />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom accent */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent mx-auto max-w-xl"
        />
      </div>
    </section>
  );
};

export default Skills;
