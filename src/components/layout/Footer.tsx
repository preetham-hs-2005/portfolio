import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter, ChevronUp } from 'lucide-react';
import { Button } from '@blinkdotnew/ui';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative py-12 px-6 border-t border-white/10 bg-black/20 backdrop-blur-sm overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="font-display font-bold text-xl tracking-tighter"
          >
            PREETHAM<span className="text-primary">.AI</span>
          </motion.div>
          <p className="text-sm text-muted-foreground max-w-xs text-center md:text-left">
            Building intelligent systems that transform ideas into real-world solutions.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6">
          <div className="flex items-center gap-4">
            <SocialIcon icon={<Github className="w-5 h-5" />} href="https://github.com/preetham-hs-2005" label="GitHub" />
            <SocialIcon icon={<Linkedin className="w-5 h-5" />} href="https://linkedin.com/in/preetham-hs-2005" label="LinkedIn" />
            <SocialIcon icon={<Mail className="w-5 h-5" />} href="mailto:preetham.hs@email.com" label="Email" />
          </div>
          <div className="text-[10px] font-mono text-muted-foreground/50 tracking-widest uppercase">
            Built by Preetham H S • AI | Backend | Innovation
          </div>
        </div>

        <div className="flex flex-col items-center md:items-end gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={scrollToTop}
            className="rounded-full bg-white/5 border border-white/10 hover:border-primary hover:text-primary transition-all"
          >
            <ChevronUp className="w-5 h-5" />
          </Button>
          <div className="text-xs text-muted-foreground">
            &copy; {currentYear} All Rights Reserved
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialIcon = ({ icon, href, label }: { icon: React.ReactNode; href: string; label: string }) => (
  <motion.a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    whileHover={{ scale: 1.1, y: -2 }}
    whileTap={{ scale: 0.95 }}
    className="p-3 rounded-xl glass hover:bg-primary/10 hover:text-primary transition-colors border border-white/5 hover:border-primary/20"
    aria-label={label}
  >
    {icon}
  </motion.a>
);

export default Footer;
