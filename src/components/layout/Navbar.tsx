import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Cpu, Trophy, Terminal as TerminalIcon, Github, Linkedin, Mail } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';
import { Button } from '@blinkdotnew/ui';

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { mode, toggleF1Mode } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4',
        scrolled ? 'bg-background/80 backdrop-blur-lg border-b border-white/10' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <div className="relative w-10 h-10 flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/20 rounded-lg blur-sm group-hover:bg-primary/40 transition-colors" />
            <Cpu className="w-6 h-6 text-primary relative z-10" />
          </div>
          <span className="font-display font-bold text-xl tracking-tighter">
            PREETHAM<span className="text-primary">.AI</span>
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full" />
            </a>
          ))}
          
          <div className="h-6 w-px bg-white/10 mx-2" />

          <Button
            variant="ghost"
            size="sm"
            onClick={toggleF1Mode}
            className={cn(
              'gap-2 font-display uppercase tracking-wider text-[10px] font-bold px-3 py-1 rounded-full border transition-all',
              mode === 'f1' 
                ? 'bg-red-600 border-red-500 text-white hover:bg-red-700 neon-border' 
                : 'bg-white/5 border-white/10 text-muted-foreground hover:text-primary hover:border-primary'
            )}
          >
            {mode === 'f1' ? <Trophy className="w-3 h-3" /> : <TerminalIcon className="w-3 h-3" />}
            {mode === 'f1' ? 'F1 Mode ON' : 'Enable F1 Mode'}
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-foreground p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-background/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
          >
            <div className="flex flex-col p-6 gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium hover:text-primary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <Button
                onClick={() => {
                  toggleF1Mode();
                  setIsOpen(false);
                }}
                className={mode === 'f1' ? 'bg-red-600' : ''}
              >
                {mode === 'f1' ? 'Switch to AI Mode' : 'Switch to F1 Mode'}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
