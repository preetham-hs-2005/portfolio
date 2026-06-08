import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Send, MessageCircle, MapPin, ExternalLink } from 'lucide-react';
import { Button } from '@blinkdotnew/ui';
import { cn } from '@/lib/utils';
import { toast } from 'react-hot-toast';

export const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));
    
    toast.success('Message sent successfully! Preetham will get back to you soon.');
    setIsSubmitting(false);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Info Side */}
          <div className="space-y-12">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs"
              >
                <MessageCircle className="w-4 h-4" />
                Get In Touch
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-4xl md:text-6xl font-display font-bold tracking-tighter"
              >
                LET'S BUILD <br />
                <span className="text-primary italic">SOMETHING NEW</span>
              </motion.h2>
            </div>

            <div className="space-y-6">
              <ContactInfoItem 
                icon={<Mail />} 
                label="Email" 
                value="preetham.hs@email.com" 
                href="mailto:preetham.hs@email.com" 
              />
              <ContactInfoItem 
                icon={<Linkedin />} 
                label="LinkedIn" 
                value="preetham-hs-2005" 
                href="https://linkedin.com/in/preetham-hs-2005" 
              />
              <ContactInfoItem 
                icon={<Github />} 
                label="GitHub" 
                value="preetham-hs-2005" 
                href="https://github.com/preetham-hs-2005" 
              />
              <ContactInfoItem 
                icon={<MapPin />} 
                label="Location" 
                value="Karnataka, India" 
              />
            </div>

            <div className="p-8 glass-card rounded-3xl border-primary/10 flex flex-col gap-4 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl group-hover:bg-primary/20 transition-all" />
              <h4 className="text-xl font-display font-bold">Open for Opportunities</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Currently looking for 2026 internships and collaborative AI/ML research projects. 
                If you have a challenging problem to solve, let's talk.
              </p>
              <Button variant="outline" className="w-fit rounded-xl gap-2 border-primary/20 hover:border-primary text-primary">
                View Resume <ExternalLink size={14} />
              </Button>
            </div>
          </div>

          {/* Form Side */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="glass-card p-8 md:p-12 rounded-[2.5rem] border-white/5 relative"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Name</label>
                  <input
                    required
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary/50 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Email</label>
                  <input
                    required
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary/50 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary/50 transition-all appearance-none">
                  <option className="bg-background">Internship Opportunity</option>
                  <option className="bg-background">Project Collaboration</option>
                  <option className="bg-background">General Inquiry</option>
                  <option className="bg-background">Just Saying Hi!</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-primary/50 transition-all resize-none"
                />
              </div>

              <Button
                disabled={isSubmitting}
                className="w-full py-8 rounded-2xl bg-primary text-primary-foreground text-lg font-bold gap-3 hover:neon-border transition-all"
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                ) : (
                  <>
                    Send Message
                    <Send size={20} />
                  </>
                )}
              </Button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ContactInfoItem = ({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) => {
  const content = (
    <div className="flex items-center gap-6 group cursor-pointer">
      <div className="w-12 h-12 rounded-2xl glass border border-white/10 flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:border-primary/50 transition-all duration-300">
        {React.cloneElement(icon as React.ReactElement, { size: 20 })}
      </div>
      <div>
        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground/50">{label}</div>
        <div className="text-lg font-medium group-hover:text-primary transition-colors">{value}</div>
      </div>
    </div>
  );

  return href ? (
    <a href={href} target="_blank" rel="noreferrer">{content}</a>
  ) : content;
};

export default Contact;
