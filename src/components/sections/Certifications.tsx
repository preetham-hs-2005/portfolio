import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Calendar, CheckCircle2 } from 'lucide-react';
import { Button } from '@blinkdotnew/ui';

const certifications = [
  {
    name: 'Generative AI for Software Development',
    issuer: 'IBM',
    date: 'Resume Credential',
    link: '',
    image: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&auto=format&fit=crop&q=60'
  },
  {
    name: 'Classifying Data using IBM Granite',
    issuer: 'IBM',
    date: 'Resume Credential',
    link: '',
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&auto=format&fit=crop&q=60'
  },
  {
    name: 'Postman API Fundamentals - Student Expert',
    issuer: 'Postman',
    date: 'Resume Credential',
    link: '',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=60'
  },
  {
    name: 'SQL Bootcamp',
    issuer: 'Udemy',
    date: 'Resume Credential',
    link: '',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=60'
  },
  {
    name: 'HTML, CSS, JavaScript, PHP',
    issuer: 'Infosys Springboard',
    date: 'Resume Credential',
    link: '',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=60'
  }
];

export const Certifications = () => {
  return (
    <section id="certifications" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between gap-6 mb-16">
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2 text-primary font-bold tracking-widest uppercase text-xs"
            >
              <Award className="w-4 h-4" />
              Verified Credentials
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-display font-bold tracking-tighter"
            >
              CERTIFICATIONS <span className="text-primary italic">& TRAINING</span>
            </motion.h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, i) => (
            <motion.div
              key={cert.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-[2rem] overflow-hidden group hover:border-primary/20 transition-all"
            >
              <div className="h-40 overflow-hidden relative">
                <img src={cert.image} alt={cert.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-50" />
                <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                <div className="absolute bottom-4 left-6 flex items-center gap-2 text-primary">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Verified</span>
                </div>
              </div>
              
              <div className="p-8 space-y-4">
                <div>
                  <h3 className="text-xl font-display font-bold leading-tight group-hover:text-primary transition-colors">{cert.name}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{cert.issuer}</p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground/60">
                    <Calendar className="w-3 h-3" />
                    {cert.date}
                  </div>
                  {cert.link ? (
                    <Button variant="ghost" size="sm" asChild className="gap-2 text-xs">
                      <a href={cert.link} target="_blank" rel="noreferrer">
                        View <ExternalLink className="w-3 h-3" />
                      </a>
                    </Button>
                  ) : (
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary/70">Listed on Resume</span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
