import React from 'react';
import { motion } from 'framer-motion';
import { skills } from '@/lib/data';
import { Zap, Layout, Server, Cpu, Database, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  { id: 'frontend', name: 'Frontend', icon: Layout, color: '#00D4FF' },
  { id: 'backend', name: 'Backend', icon: Server, color: '#FF1E56' },
  { id: 'aiml', name: 'AI / ML', icon: Brain, color: '#7B61FF' },
  { id: 'programming', name: 'Languages', icon: Cpu, color: '#FACC15' },
  { id: 'database', name: 'Databases', icon: Database, color: '#4ADE80' },
  { id: 'tools', name: 'Developer Tools', icon: Settings, color: '#94A3B8' },
];

import { Brain } from 'lucide-react';

export const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 relative bg-black/20">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs"
          >
            <Zap className="w-4 h-4 fill-primary" />
            Core Competencies
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold tracking-tighter"
          >
            TECHNICAL <span className="text-primary italic">RADAR</span>
          </motion.h2>
          <p className="text-muted-foreground max-w-xl">
            A specialized toolkit focused on building high-performance backend architectures and state-of-the-art AI systems.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, i) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 rounded-3xl border-white/5 group hover:border-primary/20 transition-all"
            >
              <div className="flex items-center gap-4 mb-8">
                <div 
                  className="w-12 h-12 rounded-xl glass border border-white/10 flex items-center justify-center transition-transform group-hover:scale-110"
                  style={{ color: category.color }}
                >
                  <category.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-display font-bold uppercase tracking-wider">{category.name}</h3>
              </div>

              <div className="flex flex-wrap gap-3">
                {(skills as any)[category.id].map((skill: string, index: number) => (
                  <motion.div
                    key={skill}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 + index * 0.05 }}
                    className="group/skill relative"
                  >
                    <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/5 text-sm font-medium hover:bg-white/10 hover:border-white/20 transition-all cursor-default">
                      {skill}
                    </div>
                    
                    {/* Tooltip or experience hint */}
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 rounded bg-primary text-primary-foreground text-[10px] font-bold opacity-0 group-hover/skill:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                      Proficient
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
