import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';

const experiences = [
  {
    role: 'Software Engineer Intern - NLP / Machine Learning',
    company: 'Flying Stock Technologies',
    period: 'Mar 2026 - Apr 2026',
    location: 'Bengaluru, India',
    description: 'Fine-tuned transformer-based models (BERT-style) for text summarization and sentiment analysis; achieved ~85% accuracy via hyperparameter tuning, data cleaning, tokenization, and feature engineering. Built end-to-end NLP pipelines and implemented attention mechanisms.',
    highlights: ['Transformer Models', 'NLP Pipelines', 'BERT & Deep Learning', 'Model Evaluation']
  },
  {
    role: 'AI Engineering Intern - Agentic AI',
    company: 'Capabl Learning',
    period: 'June 2025 - July 2025',
    location: 'Bengaluru, India',
    description: 'Applied Agentic AI concepts to build AI-driven application workflows; designed and consumed REST APIs with MySQL and MongoDB backends in scalable system design contexts.',
    highlights: ['Agentic AI', 'REST APIs', 'System Design', 'MySQL & MongoDB']
  },
  {
    role: 'B.E. Artificial Intelligence and Machine Learning',
    company: 'BNM Institute of Technology',
    period: '2023 - 2027',
    location: 'Bengaluru, India',
    description: 'Currently in 7th Semester with a 9.0 CGPA, focused on AI/ML, NLP, LLM integration, computer vision, and scalable intelligent systems.',
    highlights: ['CGPA 9.0', 'AI/ML', 'Computer Vision', '7th Semester']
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
