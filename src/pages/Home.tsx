import React, { useEffect, Suspense } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import GitHub from '@/components/sections/GitHub';
import Experience from '@/components/sections/Experience';
import Certifications from '@/components/sections/Certifications';
import Achievements from '@/components/sections/Achievements';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';
import AIAssistant from '@/components/interactive/AIAssistant';
import Terminal from '@/components/interactive/Terminal';
import TelemetryOverlay from '@/components/layout/TelemetryOverlay';

const Home = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <div className="relative">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary z-[60] origin-left"
        style={{ scaleX }}
      />

      <Hero />
      
      <div className="relative z-10 bg-background">
        <About />
        <Projects />
        <Skills />
        <GitHub />
        <Experience />
        <Certifications />
        <Achievements />
        <Contact />
        <Footer />
      </div>

      {/* Floating Tools */}
      <AIAssistant />
      <Terminal />
      <TelemetryOverlay />
    </div>
  );
};

export default Home;
