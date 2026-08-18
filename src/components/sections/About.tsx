import React from 'react';
import { motion } from 'framer-motion';
import { User, Layers, Activity, Brain, Eye, HeartPulse } from 'lucide-react';
import { cn } from '@/lib/utils';

const timeline = [
  {
    year: '01',
    title: 'AI / ML Systems',
    description: 'Building NLP models, transformer pipelines, agentic AI, and production-style deep learning systems.',
    icon: Layers,
    color: '#00D4FF'
  },
  {
    year: '02',
    title: 'Real-Time Systems',
    description: 'Designing low-latency pipelines for interactive applications, prediction systems, and live computer vision workflows.',
    icon: Activity,
    color: '#7B61FF'
  },
  {
    year: '03',
    title: 'Generative AI',
    description: 'Working with RAG, local LLMs, transformer models, agentic AI concepts, and multilingual AI assistants.',
    icon: Brain,
    color: '#FF1E56'
  },
  {
    year: '04',
    title: 'Computer Vision',
    description: 'Creating gaze estimation and real-time vision systems using OpenCV, MediaPipe, and optimized preprocessing.',
    icon: Eye,
    color: '#FACC15'
  },
  {
    year: '05',
    title: 'Healthcare Innovation',
    description: 'Applying AI and software engineering to rural health guidance and mental wellness platforms.',
    icon: HeartPulse,
    color: '#2DD4BF'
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
                I am an AI/ML engineering student specializing in NLP, Deep Learning, Agentic AI, and LLM systems with a 9.0 CGPA.
                My work connects practical software engineering with production-grade intelligent systems that run locally and on enterprise cloud infrastructures.
              </p>
              <p>
                From APIE (Adaptive Personal Intelligence Engine) and enterprise agentic reporting pipelines (Google ADK 2.0 & Vertex AI) to multilingual voice companions, audio denoisers, RAG document intelligence platforms, and gaze estimation systems, I build systems that solve real-world problems.
              </p>
            </motion.div>

            <div className="grid grid-cols-2 gap-6 pt-8">
              <div className="p-6 glass-card rounded-2xl border-white/5 space-y-2">
                <div className="text-primary font-bold text-sm uppercase tracking-widest">Education</div>
                <div className="text-white font-medium">B.E. in AI & ML</div>
                <div className="text-xs text-muted-foreground">BNM Institute of Technology</div>
              </div>
              <div className="p-6 glass-card rounded-2xl border-white/5 space-y-2">
                <div className="text-primary font-bold text-sm uppercase tracking-widest">Focus</div>
                <div className="text-white font-medium">AI & Systems</div>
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
