import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Star, Target, Code, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const achievements = [
  {
    title: '94% in 12th Grade',
    category: 'Academic',
    icon: TrendingUp,
    description: 'Outstanding performance in pre-university education with focus on STEM subjects.'
  },
  {
    title: '91% in 10th Grade',
    category: 'Academic',
    icon: Target,
    description: 'Strong foundation in secondary education with consistent top-tier results.'
  },
  {
    title: '15+ Projects Built',
    category: 'Technical',
    icon: Code,
    description: 'Developed and deployed a wide range of applications from AI models to full-stack platforms.'
  },
  {
    title: 'Active Open Source Learner',
    category: 'Community',
    icon: Star,
    description: 'Consistently contributing to and learning from the global developer ecosystem.'
  }
];

export const Achievements = () => {
  return (
    <section id="achievements" className="py-24 px-6 relative bg-black/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs"
          >
            <Trophy className="w-4 h-4 fill-primary" />
            Milestones & Honors
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold tracking-tighter"
          >
            MAJOR <span className="text-primary italic">ACHIEVEMENTS</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 rounded-3xl border-white/5 group hover:bg-primary/5 transition-all flex flex-col items-center text-center gap-4"
            >
              <div className="w-16 h-16 rounded-2xl glass border border-white/10 flex items-center justify-center text-primary group-hover:neon-border transition-all duration-500">
                <item.icon className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{item.category}</div>
                <h3 className="text-xl font-display font-bold group-hover:text-primary transition-colors">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
