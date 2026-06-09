import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const COMMANDS = {
  help: 'Available commands: about, skills, projects, github, contact, clear, exit',
  about: 'Preetham H S: AI/ML engineering student focused on full stack engineering, real-time systems, generative AI, computer vision, and healthcare innovation.',
  skills: 'Tech Radar: Python, Java, React, Node.js, Express, MongoDB, MySQL, NLP, RAG, LLMs, OpenCV, Streamlit.',
  projects: 'Featured: Real-Time Gaze Estimation, F1 Prediction League, AI Village Health Companion, AI Document Intelligence, Mental Wellness Platform, Minecraft Mods.',
  contact: 'Email: preetham.achar30@gmail.com | LinkedIn: https://www.linkedin.com/in/preetham-h-s-831a30299',
    help: 'Available commands: about, skills, projects, contact, clear, exit',
    about: 'Preetham H S: AI/ML engineering student focused on full stack engineering, real-time systems, generative AI, computer vision, and healthcare innovation.',
    skills: 'Tech Radar: Python, Java, React, Node.js, Express, MongoDB, MySQL, NLP, RAG, LLMs, OpenCV, Streamlit.',
    projects: 'Featured: Real-Time Gaze Estimation, F1 Prediction League, AI Village Health Companion, AI Document Intelligence, Mental Wellness Platform, Minecraft Mods.',
    contact: 'Email: preetham.achar30@gmail.com | LinkedIn: https://www.linkedin.com/in/preetham-h-s-831a30299',
};

export const Terminal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ type: 'cmd' | 'resp'; text: string }[]>([
    { type: 'resp', text: 'Welcome to Preetham-OS v2.0.0' },
    { type: 'resp', text: 'Type "help" to see available commands.' }
  ]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.toLowerCase().trim();
    if (!cmd) return;

    const newHistory = [...history, { type: 'cmd' as const, text: cmd }];

    if (cmd === 'clear') {
      setHistory([]);
    } else if (cmd === 'exit') {
      setIsOpen(false);
    } else if (COMMANDS[cmd as keyof typeof COMMANDS]) {
      newHistory.push({ type: 'resp', text: COMMANDS[cmd as keyof typeof COMMANDS] });
      setHistory(newHistory);
    } else {
      newHistory.push({ type: 'resp', text: `Command not found: ${cmd}. Type "help" for assistance.` });
      setHistory(newHistory);
    }

    setInput('');
  };

  return (
    <>
      {/* Floating Toggle */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 z-40 p-4 rounded-2xl bg-primary text-primary-foreground shadow-lg hover:neon-border transition-all flex items-center justify-center"
      >
        <TerminalIcon className="w-6 h-6" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 md:inset-auto md:bottom-32 md:right-6 md:w-[500px] md:h-[400px] z-50 glass rounded-t-3xl md:rounded-3xl border border-white/10 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-white/5 border-b border-white/5">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <span className="text-xs font-mono font-bold ml-2 text-muted-foreground uppercase tracking-widest">Preetham-OS</span>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-white transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Terminal Body */}
            <div 
              ref={scrollRef}
              className="flex-1 p-6 font-mono text-sm overflow-y-auto space-y-2 scrollbar-hide bg-black/40"
            >
              {history.map((line, i) => (
                <div key={i} className={cn(
                  "flex gap-2",
                  line.type === 'cmd' ? "text-primary" : "text-muted-foreground"
                )}>
                  {line.type === 'cmd' && <ChevronRight className="w-4 h-4 shrink-0 mt-0.5" />}
                  <span className="break-words">{line.text}</span>
                </div>
              ))}
            </div>

            {/* Input */}
            <form onSubmit={handleCommand} className="p-4 bg-white/5 border-t border-white/5 flex items-center gap-2">
              <ChevronRight className="w-4 h-4 text-primary shrink-0" />
              <input
                autoFocus
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a command..."
                className="flex-1 bg-transparent border-none outline-none text-primary font-mono text-sm placeholder:text-muted-foreground/30"
              />
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Terminal;
