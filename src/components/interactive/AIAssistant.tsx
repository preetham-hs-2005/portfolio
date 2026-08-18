import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, User, Sparkles, MessageSquare } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@blinkdotnew/ui';

const PRESET_QUESTIONS = [
  'Tell me about APIE Engine',
  'Tell me about Experience',
  'Show Technical Radar',
  'Download Resume',
  'About Preetham'
];

const RESPONSES: Record<string, string> = {
  'tell me about apie engine': 'APIE (Adaptive Personal Intelligence Engine) is Preetham\'s ongoing privacy-first Windows desktop intelligence system. It records fine-grained activity and uses a time-aware Markov Chain model (81.90% Top-3 accuracy across 39k+ events) to predict user workflows 100% offline.',
  'tell me about experience': 'Preetham has completed 3 internships: Forward Deployed Engineer Intern at Subhanu Technologies (Google ADK 2.0 & Vertex AI), Software Engineer Intern (NLP/ML) at Flying Stock Technologies, and AI/MERN Intern at Capabl Learning.',
  'show technical radar': 'Preetham\'s stack includes Agentic AI (Google ADK 2.0, Vertex AI, LangChain, RAG), Deep Learning (PyTorch, TensorFlow, 1D U-Net CNN), Python, FastAPI, SQLite WAL, Node.js, Express, MySQL, MongoDB, OpenCV, and Pytest.',
  'download resume': 'You can download Preetham\'s updated PDF resume using the "Download Resume" button in the Hero or Contact sections. Reach out at preetham.achar30@gmail.com.',
  'about preetham': 'Preetham H S is an AI/ML Engineer specializing in NLP, Deep Learning, Agentic AI, and LLM Systems (9.0 CGPA at BNM Institute of Technology). He builds scalable, production-grade intelligent systems.',
  'default': 'I\'m Preetham\'s AI Assistant. Ask me about APIE, his enterprise experience at Subhanu Technologies, projects, skills, or contact info!'
};

export const AIAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'ai' | 'user'; text: string }[]>([
    { role: 'ai', text: 'Hi! I\'m Preetham\'s AI Assistant. How can I help you today?' }
  ]);

  const handleSend = (text: string) => {
    const userMsg = { role: 'user' as const, text };
    const query = text.toLowerCase().trim();
    const aiMsg = { 
      role: 'ai' as const, 
      text: RESPONSES[query] || RESPONSES['default'] 
    };

    setMessages(prev => [...prev, userMsg, aiMsg]);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 p-4 rounded-2xl bg-accent text-accent-foreground shadow-lg hover:neon-border transition-all flex items-center justify-center group"
      >
        <Bot className="w-6 h-6 group-hover:rotate-12 transition-transform" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20, x: 20 }}
            className="fixed bottom-24 right-6 w-[350px] md:w-[400px] h-[500px] z-50 glass rounded-3xl border border-white/10 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-6 bg-accent/20 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm">AI Assistant</h3>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Online</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    "flex gap-3 max-w-[85%]",
                    msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-lg shrink-0 flex items-center justify-center",
                    msg.role === 'ai' ? "bg-accent/20 text-accent" : "bg-primary/20 text-primary"
                  )}>
                    {msg.role === 'ai' ? <Bot size={16} /> : <User size={16} />}
                  </div>
                  <div className={cn(
                    "p-3 rounded-2xl text-sm leading-relaxed",
                    msg.role === 'ai' ? "bg-white/5 rounded-tl-none" : "bg-accent text-white rounded-tr-none"
                  )}>
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Suggestions */}
            <div className="px-6 py-2 flex gap-2 overflow-x-auto scrollbar-hide border-t border-white/5 bg-black/20">
              {PRESET_QUESTIONS.map(q => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  className="px-3 py-1.5 rounded-full glass border border-white/10 text-[10px] font-medium whitespace-nowrap hover:border-accent/50 hover:text-accent transition-all"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Footer */}
            <div className="p-4 bg-white/5 flex gap-2">
              <div className="flex-1 relative">
                <input
                  type="text"
                  placeholder="Ask me anything..."
                  className="w-full bg-background/50 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:border-accent/50 transition-all"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      handleSend(e.currentTarget.value);
                      e.currentTarget.value = '';
                    }
                  }}
                />
              </div>
              <Button size="icon" className="rounded-xl bg-accent hover:bg-accent/80">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;
