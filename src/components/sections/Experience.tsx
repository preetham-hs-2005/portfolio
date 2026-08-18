import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin, Calendar } from 'lucide-react';

const experiences = [
  {
    role: 'Forward Deployed Engineer Intern',
    company: 'Subhanu Technologies',
    period: 'Jul 2026 - Present',
    location: 'Bengaluru, India',
    description: 'Engineered an agentic AI reporting platform using Google ADK 2.0 and Vertex AI — LLM-driven pipelines that automate data aggregation, insight generation, and structured business report delivery for enterprise clients.',
    highlights: ['Google ADK 2.0', 'Vertex AI', 'Agentic AI', 'LLM Pipelines', 'Enterprise Reporting']
  },
  {
    role: 'Software Engineer Intern - NLP / Machine Learning',
    company: 'Flying Stock Technologies',
    period: 'Mar 2024 - Apr 2024',
    location: 'Bengaluru, India',
    description: 'Increased model F1-score to 0.85 by implementing custom tokenization, data augmentation, and grid-search hyperparameter optimization on transformer-based NLP models for text summarization and sentiment analysis. Architected end-to-end NLP pipelines utilizing multi-head attention mechanisms and feature engineering with Pandas and NumPy, reducing preprocessing time by 30%.',
    highlights: ['Transformer Fine-Tuning', 'F1-Score 0.85', 'Multi-Head Attention', '30% Faster Preprocessing']
  },
  {
    role: 'AI and MERN Stack Intern - Agentic AI',
    company: 'Capabl Learning',
    period: 'Jun 2025 - Jul 2025',
    location: 'Bengaluru, India',
    description: 'Developed autonomous agentic workflows to automate complex multi-step application tasks, integrating LLM-based decision logic with REST API backends. Designed and deployed scalable API services using Node.js and MongoDB, applying CI/CD principles to streamline integration between AI agents and web frontends.',
    highlights: ['Agentic Workflows', 'LLM Decision Logic', 'Node.js & MongoDB', 'REST APIs & CI/CD']
  },
  {
    role: 'B.E. Artificial Intelligence and Machine Learning',
    company: 'BNM Institute of Technology',
    period: '2023 - 2027',
    location: 'Bengaluru, India',
    description: '7th Semester with a 9.0 / 10 CGPA. Expected graduation in 2027. Focused on Transformer fine-tuning, LLM integration, agentic AI workflows, deep learning, computer vision, and scalable intelligent systems.',
    highlights: ['CGPA 9.0 / 10', '7th Semester', 'AI/ML Specialization', 'Expected Grad 2027']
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
              key={exp.role + exp.company}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 rounded-3xl border-white/5 group hover:border-primary/20 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-display font-bold group-hover:text-primary transition-colors">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-muted-foreground mt-1">
                      <GraduationCap className="w-4 h-4 text-primary" />
                      <span className="font-medium text-white/90">{exp.company}</span>
                    </div>
                  </div>
                  <div className="flex flex-col md:items-end text-sm text-muted-foreground/80 font-mono">
                    <div className="flex items-center gap-2 text-primary">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground/60 mt-0.5">
                      <MapPin className="w-3 h-3" />
                      {exp.location}
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  {exp.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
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
