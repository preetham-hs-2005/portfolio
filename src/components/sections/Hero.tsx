import React from 'react';
import { motion } from 'framer-motion';
import { NeuralNetwork } from '@/components/canvas/NeuralNetwork';
import { Button } from '@blinkdotnew/ui';
import { ChevronDown, ArrowRight, Download, Github, Linkedin } from 'lucide-react';

const stats = [
  { label: 'Projects Built', value: '6' },
  { label: 'Technologies', value: '10+' },
  { label: 'Internships', value: '2' },
  { label: 'CGPA', value: '9.0' },
];

const story = [
  'Full Stack Engineering',
  'Real-Time Systems',
  'Generative AI',
  'Computer Vision',
  'Healthcare Innovation'
];

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Effect */}
      <NeuralNetwork />
      
      {/* Radial Gradient Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,hsl(var(--background))_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="flex flex-col gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for Internships 2026
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-[clamp(3rem,7vw,7rem)] font-display font-bold leading-[0.9] tracking-tighter whitespace-nowrap"
            >
              PREETHAM <span className="text-primary italic">H S</span>
            </motion.h1>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-wrap gap-3 text-sm md:text-base font-medium text-muted-foreground"
            >
              {story.map((item, index) => (
                <span key={item} className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  {item}
                  {index < story.length - 1 && <span className="text-primary/50">/</span>}
                </span>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="max-w-lg text-muted-foreground text-lg leading-relaxed"
            >
              Building intelligent systems that transform complex data into real-world solutions. 
              Fusing engineering precision with AI innovation.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <Button size="lg" asChild className="rounded-full px-8 gap-2 group relative overflow-hidden bg-primary text-primary-foreground hover:neon-border transition-all">
              <a href="#projects">
                Explore Projects
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild className="rounded-full px-8 gap-2 glass border-white/10 hover:border-primary transition-all">
              <a href="/Preetham_HS_Resume.pdf" download>
                <Download className="w-4 h-4" />
                Download Resume
              </a>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="flex items-center gap-6"
          >
            <SocialLink href="https://github.com/preetham-hs-2005" icon={<Github />} />
            <SocialLink href="https://www.linkedin.com/in/preetham-h-s-831a30299" icon={<Linkedin />} />
          </motion.div>
        </div>

        <div className="space-y-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mx-auto w-full max-w-[264px] md:max-w-[304px] glass-card rounded-full p-3 md:p-4 overflow-hidden border border-white/10"
          >
            <div className="relative aspect-square rounded-full overflow-hidden bg-white/5 ring-1 ring-white/5">
              <img
                src="/1780943736768.png"
                alt="Preetham H S portrait"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.55 + i * 0.1 }}
                className="glass-card p-6 rounded-3xl flex flex-col gap-2 group"
              >
                <span className="text-2xl md:text-3xl font-display font-bold text-primary group-hover:scale-105 transition-transform origin-left">
                  {stat.value}
                </span>
                <span className="text-xs text-muted-foreground uppercase tracking-widest font-bold">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground/30 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
      >
        <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Scroll to explore</span>
        <ChevronDown className="w-5 h-5" />
      </motion.div>
    </section>
  );
};

const SocialLink = ({ href, icon }: { href: string; icon: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="text-muted-foreground hover:text-primary transition-colors p-2 glass rounded-lg border border-white/5 hover:border-primary/20"
  >
    {React.cloneElement(icon as React.ReactElement<{ size?: number }>, { size: 20 })}
  </a>
);

export default Hero;
