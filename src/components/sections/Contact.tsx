import React from 'react';
import { motion } from 'framer-motion';
import { Download, Linkedin, Mail, MapPin, MessageCircle, Phone, ExternalLink } from 'lucide-react';
import { Button } from '@blinkdotnew/ui';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-start">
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
                value="preetham.achar30@gmail.com" 
                href="mailto:preetham.achar30@gmail.com" 
              />
              <ContactInfoItem 
                icon={<Linkedin />} 
                label="LinkedIn" 
                value="preetham-h-s-831a30299" 
                href="https://www.linkedin.com/in/preetham-h-s-831a30299" 
              />
              <ContactInfoItem 
                icon={<Phone />} 
                label="Phone" 
                value="+91 6363374429" 
                href="tel:+916363374429"
              />
              {/* GitHub contact removed per user request */}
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
              <Button variant="outline" asChild className="w-fit rounded-xl gap-2 border-primary/20 hover:border-primary text-primary">
                <a href="/Preetham_HS_Resume.pdf" download>
                  Download Resume <Download size={14} />
                </a>
              </Button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="glass-card p-8 md:p-12 rounded-[2rem] border-white/5 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.16),transparent_45%)] pointer-events-none" />
            <div className="relative space-y-8">
              <div className="space-y-3">
                <div className="text-primary font-bold text-sm uppercase tracking-widest">Direct Contact</div>
                <h3 className="text-3xl md:text-4xl font-display font-bold tracking-tight">Preetham</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Reach me directly by email or LinkedIn for internships, AI/ML projects, healthcare platforms, and full-stack collaborations.
                </p>
              </div>

              <div className="grid gap-4">
                <QuickLink href="mailto:preetham.achar30@gmail.com" icon={<Mail />} label="Email" value="preetham.achar30@gmail.com" />
                <QuickLink href="https://www.linkedin.com/in/preetham-h-s-831a30299" icon={<Linkedin />} label="LinkedIn" value="preetham-h-s-831a30299" />
                <QuickLink href="https://preetham30.vercel.app" icon={<ExternalLink />} label="Website" value="preetham30.vercel.app" />
              </div>

              <Button asChild className="w-full rounded-2xl py-6 gap-2 font-bold">
                <a href="mailto:preetham.achar30@gmail.com">
                  Email Preetham
                  <Mail size={18} />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const QuickLink = ({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href: string }) => (
  <a
    href={href}
    target={href.startsWith('mailto:') ? undefined : '_blank'}
    rel={href.startsWith('mailto:') ? undefined : 'noreferrer'}
    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 hover:border-primary/40 hover:bg-primary/5 transition-all"
  >
    <div className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center text-primary">
      {React.cloneElement(icon as React.ReactElement<{ size?: number }>, { size: 18 })}
    </div>
    <div className="min-w-0">
      <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground/50">{label}</div>
      <div className="text-sm md:text-base font-medium truncate">{value}</div>
    </div>
  </a>
);

const ContactInfoItem = ({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) => {
  const content = (
    <div className="flex items-center gap-6 group cursor-pointer">
      <div className="w-12 h-12 rounded-2xl glass border border-white/10 flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:border-primary/50 transition-all duration-300">
        {React.cloneElement(icon as React.ReactElement<{ size?: number }>, { size: 20 })}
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
