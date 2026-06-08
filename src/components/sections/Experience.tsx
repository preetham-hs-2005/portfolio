import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';

const experiences = [
  {
    role: 'AIML Engineering Student',
    company: 'VTU Affiliated Engineering College',
    period: '2023 - Present',
    location: 'Karnataka, India',
    description: 'Focusing on Computer Vision, NLP, and advanced Machine Learning architectures. Building real-world AI applications.',
    highlights: ['Specialization in AI/ML', 'Core Backend Development', 'Open Source Contributor']
  },
  {
    role: 'Backend Developer Intern',
    company: 'Innovation Lab',
    period: 'Summer 2025',
    location: 'Remote',
    description: 'Worked on scalable cloud architectures and API development for enterprise legal platforms.',
    highlights: ['API Optimization', 'Database Architecture', 'Cloud Integration']
  }
];

export const Experience = () => {
  return (
    <section id="experience" className="py-24 px-6 relative bg-black/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center text-center mb-16 space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs"
          >
            <Briefcase className="w-4 h-4" />
            Career Roadmap
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-display font-bold tracking-tighter"
          >
            EXPERIENCE <span className="text-primary italic">& EDUCATION</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 rounded-3xl border-white/5 group hover:border-primary/20 transition-all"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-2xl font-display font-bold group-hover:text-primary transition-colors">{exp.role}</h3>
                  <div className="flex items-center gap-2 text-muted-foreground mt-1">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    <span>{exp.company}</span>
                  </div>
                </div>
                <div className="flex flex-col md:items-end text-sm text-muted-foreground/60">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3" />
                    {exp.period}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3 h-3" />
                    {exp.location}
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                {exp.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {exp.highlights.map((highlight) => (
                  <span key={highlight} className="px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-bold uppercase tracking-widest">
                    {highlight}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
