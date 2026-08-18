import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skills } from '@/lib/data';
import {
  Zap, Server, Cloud, Brain, Cpu, Database, Settings, Layers, Sparkles,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';

const categories = [
  { id: 'agentic', name: 'Agentic AI & LLM', icon: Brain, color: '#A855F7' },
  { id: 'aiml', name: 'AI / Deep Learning', icon: Zap, color: '#7B61FF' },
  { id: 'dataEngineering', name: 'Data Engineering', icon: Layers, color: '#38BDF8' },
  { id: 'backend', name: 'Backend & APIs', icon: Server, color: '#FF1E56' },
  { id: 'database', name: 'Databases', icon: Database, color: '#4ADE80' },
  { id: 'devops', name: 'DevOps & Tools', icon: Settings, color: '#FACC15' },
  { id: 'cloud', name: 'Cloud', icon: Cloud, color: '#FFB86C' },
  { id: 'programming', name: 'Languages', icon: Cpu, color: '#00D4FF' },
];

export const Skills = () => {
  const [hoveredBranch, setHoveredBranch] = useState<string | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const totalSkills = Object.values(skills).reduce((acc, curr) => acc + (Array.isArray(curr) ? curr.length : 0), 0);

  return (
    <section id="skills" className="py-24 px-4 md:px-6 relative overflow-hidden">
      {/* Ambient glow */}
      {hoveredBranch && (
        <div
          className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] rounded-full blur-[180px] pointer-events-none transition-all duration-500 opacity-10"
          style={{ background: categories.find(c => c.id === hoveredBranch)?.color }}
        />
      )}

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-14 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase"
          >
            <Sparkles className="w-4 h-4 fill-primary" />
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
            {totalSkills} skills unlocked across {categories.length} engineering branches.
          </motion.p>

          {/* XP Bar */}
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            whileInView={{ opacity: 1, width: '100%' }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="max-w-sm w-full"
          >
            <div className="flex items-center justify-between text-[10px] font-mono text-muted-foreground mb-1.5">
              <span>SKILL_PROGRESSION</span>
              <span className="text-primary font-bold">{totalSkills}/{totalSkills} UNLOCKED</span>
            </div>
            <div className="h-2 rounded-full bg-white/5 border border-white/10 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="h-full rounded-full bg-gradient-to-r from-primary via-purple-400 to-cyan-400"
                style={{ boxShadow: '0 0 12px rgba(123,97,255,0.5)' }}
              />
            </div>
          </motion.div>
        </div>

        {/* Skill Tree Branches */}
        <div className="space-y-4">
          {categories.map((cat, catIdx) => {
            const CatIcon = cat.icon;
            const catSkills: string[] = (skills as any)[cat.id] || [];
            const isBranchHovered = hoveredBranch === cat.id;

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIdx * 0.06 }}
                className="skill-tree-branch"
                onMouseEnter={() => setHoveredBranch(cat.id)}
                onMouseLeave={() => setHoveredBranch(null)}
              >
                <div className="flex items-stretch gap-0">
                  {/* Category Hub (left) */}
                  <div
                    className={cn(
                      "shrink-0 w-[140px] md:w-[180px] rounded-l-2xl border-y border-l p-4 flex flex-col items-center justify-center gap-2 transition-all duration-300 relative overflow-hidden",
                      isBranchHovered ? "bg-white/[0.06]" : "bg-white/[0.02]"
                    )}
                    style={{
                      borderColor: isBranchHovered ? `${cat.color}50` : 'rgba(255,255,255,0.06)',
                    }}
                  >
                    {/* Glow behind icon */}
                    <div
                      className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                      style={{
                        background: `radial-gradient(circle at center, ${cat.color}15 0%, transparent 70%)`,
                        opacity: isBranchHovered ? 1 : 0,
                      }}
                    />

                    <div
                      className={cn(
                        "relative w-11 h-11 rounded-xl flex items-center justify-center border transition-all duration-300",
                        isBranchHovered ? "scale-110" : ""
                      )}
                      style={{
                        borderColor: `${cat.color}${isBranchHovered ? '80' : '40'}`,
                        color: cat.color,
                        backgroundColor: `${cat.color}${isBranchHovered ? '20' : '10'}`,
                        boxShadow: isBranchHovered ? `0 0 25px ${cat.color}30` : 'none',
                      }}
                    >
                      <CatIcon className="w-5 h-5" />
                    </div>

                    <span className="relative text-[11px] md:text-xs font-display font-bold text-center leading-tight text-white/80">
                      {cat.name}
                    </span>

                    <span className="relative text-[9px] font-mono text-muted-foreground">
                      {catSkills.length} skills
                    </span>
                  </div>

                  {/* Branch line connector */}
                  <div className="flex items-center shrink-0 w-6 md:w-10 relative">
                    <div
                      className="absolute top-1/2 left-0 right-0 h-0.5 transition-all duration-300"
                      style={{
                        background: isBranchHovered
                          ? `linear-gradient(90deg, ${cat.color}, ${cat.color}60)`
                          : `linear-gradient(90deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))`,
                        boxShadow: isBranchHovered ? `0 0 8px ${cat.color}40` : 'none',
                      }}
                    />
                    {/* Connector dot */}
                    <div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full transition-all duration-300"
                      style={{
                        background: cat.color,
                        boxShadow: isBranchHovered ? `0 0 10px ${cat.color}` : `0 0 4px ${cat.color}50`,
                        opacity: isBranchHovered ? 1 : 0.5,
                      }}
                    />
                  </div>

                  {/* Skill Nodes (right) — horizontal scroll area */}
                  <div
                    className={cn(
                      "flex-1 rounded-r-2xl border-y border-r p-3 md:p-4 overflow-x-auto transition-all duration-300 relative",
                      isBranchHovered ? "bg-white/[0.04]" : "bg-white/[0.015]"
                    )}
                    style={{
                      borderColor: isBranchHovered ? `${cat.color}30` : 'rgba(255,255,255,0.06)',
                    }}
                  >
                    {/* Horizontal connection line behind nodes */}
                    <div
                      className="absolute top-1/2 left-0 right-4 h-px -translate-y-1/2 pointer-events-none transition-all duration-300"
                      style={{
                        background: isBranchHovered
                          ? `linear-gradient(90deg, ${cat.color}40, ${cat.color}15, transparent)`
                          : 'linear-gradient(90deg, rgba(255,255,255,0.04), transparent)',
                      }}
                    />

                    <div className="flex items-center gap-3 relative z-10">
                      {catSkills.map((skill, idx) => {
                        const isSkillHovered = hoveredSkill === `${cat.id}-${skill}`;

                        return (
                          <React.Fragment key={skill}>
                            {/* Branch connector dot between nodes */}
                            {idx > 0 && (
                              <div
                                className="shrink-0 w-1.5 h-1.5 rounded-full transition-all duration-300"
                                style={{
                                  background: isBranchHovered ? cat.color : 'rgba(255,255,255,0.1)',
                                  opacity: isBranchHovered ? 0.5 : 0.3,
                                }}
                              />
                            )}

                            {/* Skill Node */}
                            <motion.div
                              initial={{ opacity: 0, scale: 0.8 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ delay: catIdx * 0.04 + idx * 0.03 }}
                              whileHover={{ scale: 1.08, y: -3 }}
                              className="shrink-0 cursor-default select-none"
                              onMouseEnter={() => setHoveredSkill(`${cat.id}-${skill}`)}
                              onMouseLeave={() => setHoveredSkill(null)}
                            >
                              <div
                                className={cn(
                                  "relative px-4 py-2.5 rounded-xl border flex items-center gap-2 transition-all duration-300",
                                  isSkillHovered ? "bg-white/10" : "bg-white/[0.03]"
                                )}
                                style={{
                                  borderColor: isSkillHovered
                                    ? `${cat.color}80`
                                    : isBranchHovered
                                      ? `${cat.color}35`
                                      : 'rgba(255,255,255,0.06)',
                                  boxShadow: isSkillHovered
                                    ? `0 0 20px ${cat.color}25, 0 4px 12px rgba(0,0,0,0.3)`
                                    : 'none',
                                }}
                              >
                                <CheckCircle2
                                  className="w-3.5 h-3.5 shrink-0 transition-colors duration-300"
                                  style={{
                                    color: isSkillHovered || isBranchHovered ? cat.color : 'rgba(255,255,255,0.2)',
                                  }}
                                />
                                <span className={cn(
                                  "text-xs font-medium whitespace-nowrap transition-colors duration-200",
                                  isSkillHovered ? "text-white" : "text-white/75"
                                )}>
                                  {skill}
                                </span>
                              </div>
                            </motion.div>
                          </React.Fragment>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <style>{`
        .skill-tree-branch {
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* Custom scrollbar for skill nodes */
        .skill-tree-branch ::-webkit-scrollbar {
          height: 4px;
        }
        .skill-tree-branch ::-webkit-scrollbar-track {
          background: transparent;
        }
        .skill-tree-branch ::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.1);
          border-radius: 4px;
        }
        .skill-tree-branch:hover ::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.2);
        }
      `}</style>
    </section>
  );
};

export default Skills;
