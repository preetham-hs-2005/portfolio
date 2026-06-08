import React from 'react';
import { motion } from 'framer-motion';
import { User, Rocket, Code, Brain, Flag, Trophy } from 'lucide-react';

const timeline = [
  {
    year: '2023',
    title: 'Engineering Journey Started',
    description: 'Began Bachelor of Engineering in AI & Machine Learning.',
    icon: Rocket,
    color: '#00D4FF'
  },
  {
    year: '2024',
    title: 'First Major Project',
    description: 'Built a robust Library Management System using Java and MySQL.',
    icon: Code,
    color: '#7B61FF'
  },
  {
    year: '2025',
    title: 'Cloud & AI Innovation',
    description: 'Developed Cloud Legal Advisor and started exploring RAG systems.',
    icon: Brain,
    color: '#FF1E56'
  },
  {
    year: '2026',
    title: 'Next Gen Systems',
    description: 'Building advanced Eye Tracking and F1 Outcome Prediction models.',
    icon: Flag,
    color: '#FACC15'
  }
];

export const About = () => {
  return (
    <section id="about" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Content side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs"
              >
                <User className="w-4 h-4" />
                Origin Story
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-display font-bold tracking-tighter"
              >
                ABOUT <span className="text-primary italic">PREETHAM</span>
              </motion.h2>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="space-y-6 text-muted-foreground text-lg leading-relaxed"
            >
              <p>
                I am an AIML Engineering student with a deep passion for building backend systems and intelligent AI solutions. 
                My focus lies at the intersection of complex algorithms and real-world application.
              </p>
              <p>
                From developing race outcome predictors for Formula 1 to creating real-time eye tracking systems, 
                I strive to push the boundaries of what is possible with data and code.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-6 pt-8">
              <div className="p-6 glass-card rounded-2xl border-white/5 space-y-2">
                <div className="text-primary font-bold text-sm uppercase tracking-widest">Education</div>
                <div className="text-white font-medium">B.E. in AI & ML</div>
                <div className="text-xs text-muted-foreground">VTU Affiliated Engineering</div>
              </div>
              <div className="p-6 glass-card rounded-2xl border-white/5 space-y-2">
                <div className="text-primary font-bold text-sm uppercase tracking-widest">Focus</div>
                <div className="text-white font-medium">Full Stack & AI</div>
                <div className="text-xs text-muted-foreground">Scalable Architecture</div>
              </div>
            </div>
          </div>

          {/* Timeline side */}
          <div className="relative pl-8 md:pl-0">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-secondary opacity-30" />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className={cn(
                    "relative flex flex-col md:flex-row items-center gap-8",
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  )}
                >
                  {/* Point */}
                  <div className="absolute left-[-26px] md:left-1/2 md:-translate-x-1/2 w-12 h-12 rounded-full glass border border-white/20 flex items-center justify-center z-10 bg-background group">
                    <item.icon className="w-5 h-5 text-white transition-transform group-hover:scale-110" style={{ color: item.color }} />
                  </div>

                  {/* Content Card */}
                  <div className={cn(
                    "w-full md:w-[45%] p-6 glass-card rounded-2xl border-white/5 hover:border-primary/20 transition-all",
                    i % 2 === 0 ? "md:text-left" : "md:text-right"
                  )}>
                    <div className="text-xs font-mono font-bold text-primary mb-2">{item.year}</div>
                    <h4 className="text-lg font-display font-bold mb-2">{item.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  
                  {/* Spacer for desktop */}
                  <div className="hidden md:block md:w-[45%]" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
