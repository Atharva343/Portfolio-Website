import React, { useRef } from 'react';
import { useScroll, motion } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';

export const AboutSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of the overall About section container
  // "start start" triggers when the container top meets the viewport top
  // "end end" triggers when the container bottom meets the viewport bottom
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const aboutText = "I'm Atharva More, a passionate Full Stack Developer who enjoys building scalable backend systems, modern frontend experiences and AI-powered applications. I love solving real-world problems using clean architecture, Spring Boot, Microservices, React and modern cloud technologies. Coding is the backbone of everything. It powers ideas, connects people and builds the future. I believe in writing clean code, following best engineering practices and continuously learning new technologies to create meaningful software.";

  return (
    <div
      ref={containerRef}
      id="about"
      className="relative h-[220vh] w-full bg-[#0C0C0C]"
    >
      {/* Sticky viewport wrapper that locks the section in place while scrolling */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-[#0C0C0C] px-5 sm:px-8 md:px-10 py-20 select-none">
        
        {/* Absolute Corner SVG Illustrations with subtle asynchronous floating animations */}
        {/* Top Left - Git Branch Tree */}
        <FadeIn
          delay={0.1}
          x={-80}
          y={0}
          duration={0.9}
          className="hidden md:block absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%] z-10 w-[110px] sm:w-[150px] md:w-[190px]"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto text-cyan-400/60 drop-shadow-[0_0_12px_rgba(34,211,238,0.25)]">
              <path d="M25 15v70M25 50c12 0 20-8 20-20M25 65c12 0 20 8 20 20" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              <circle cx="25" cy="15" r="7" fill="#0C0C0C" stroke="currentColor" strokeWidth="4"/>
              <circle cx="25" cy="50" r="7" fill="#0C0C0C" stroke="currentColor" strokeWidth="4"/>
              <circle cx="25" cy="85" r="7" fill="#0C0C0C" stroke="currentColor" strokeWidth="4"/>
              <circle cx="45" cy="30" r="7" fill="#0C0C0C" stroke="currentColor" strokeWidth="4"/>
              <circle cx="45" cy="85" r="7" fill="#0C0C0C" stroke="currentColor" strokeWidth="4"/>
            </svg>
          </motion.div>
        </FadeIn>

        {/* Bottom Left - Database/Server Stack */}
        <FadeIn
          delay={0.25}
          x={-80}
          y={0}
          duration={0.9}
          className="hidden md:block absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%] z-10 w-[90px] sm:w-[130px] md:w-[160px]"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto text-orange-400/60 drop-shadow-[0_0_12px_rgba(251,146,60,0.25)]">
              <rect x="15" y="15" width="70" height="20" rx="4" stroke="currentColor" strokeWidth="4"/>
              <rect x="15" y="40" width="70" height="20" rx="4" stroke="currentColor" strokeWidth="4"/>
              <rect x="15" y="65" width="70" height="20" rx="4" stroke="currentColor" strokeWidth="4"/>
              <circle cx="27" cy="25" r="3" fill="currentColor"/>
              <circle cx="27" cy="50" r="3" fill="currentColor"/>
              <circle cx="27" cy="75" r="3" fill="currentColor"/>
              <line x1="42" y1="25" x2="73" y2="25" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              <line x1="42" y1="50" x2="73" y2="50" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              <line x1="42" y1="75" x2="73" y2="75" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
            </svg>
          </motion.div>
        </FadeIn>

        {/* Top Right - AI Neural Network Nodes */}
        <FadeIn
          delay={0.15}
          x={80}
          y={0}
          duration={0.9}
          className="hidden md:block absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%] z-10 w-[110px] sm:w-[150px] md:w-[190px]"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto text-purple-400/60 drop-shadow-[0_0_12px_rgba(192,132,252,0.25)]">
              <line x1="20" y1="50" x2="50" y2="20" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3"/>
              <line x1="20" y1="50" x2="50" y2="50" stroke="currentColor" strokeWidth="2"/>
              <line x1="20" y1="50" x2="50" y2="80" stroke="currentColor" strokeWidth="2" strokeDasharray="3 3"/>
              <line x1="50" y1="20" x2="80" y2="35" stroke="currentColor" strokeWidth="2"/>
              <line x1="50" y1="50" x2="80" y2="35" stroke="currentColor" strokeWidth="2"/>
              <line x1="50" y1="50" x2="80" y2="65" stroke="currentColor" strokeWidth="2"/>
              <line x1="50" y1="80" x2="80" y2="65" stroke="currentColor" strokeWidth="2"/>
              <circle cx="20" cy="50" r="6" fill="#0C0C0C" stroke="currentColor" strokeWidth="3"/>
              <circle cx="50" cy="20" r="6" fill="#0C0C0C" stroke="currentColor" strokeWidth="3"/>
              <circle cx="50" cy="50" r="6" fill="#0C0C0C" stroke="currentColor" strokeWidth="3"/>
              <circle cx="50" cy="80" r="6" fill="#0C0C0C" stroke="currentColor" strokeWidth="3"/>
              <circle cx="80" cy="35" r="6" fill="#0C0C0C" stroke="currentColor" strokeWidth="3"/>
              <circle cx="80" cy="65" r="6" fill="#0C0C0C" stroke="currentColor" strokeWidth="3"/>
            </svg>
          </motion.div>
        </FadeIn>

        {/* Bottom Right - Cloud Deployment Model */}
        <FadeIn
          delay={0.3}
          x={80}
          y={0}
          duration={0.9}
          className="hidden md:block absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%] z-10 w-[110px] sm:w-[150px] md:w-[185px]"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto text-blue-400/60 drop-shadow-[0_0_12px_rgba(96,165,250,0.25)]">
              <path d="M38 65h24a14 14 0 0012-21 16 16 0 00-30-7 13 13 0 00-12 13 13 13 0 0012 15z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
              <rect x="25" y="68" width="22" height="13" rx="2" stroke="currentColor" strokeWidth="3"/>
              <rect x="53" y="68" width="22" height="13" rx="2" stroke="currentColor" strokeWidth="3"/>
              <path d="M36 65v3M64 65v3" stroke="currentColor" strokeWidth="3"/>
            </svg>
          </motion.div>
        </FadeIn>

        {/* Main Content */}
        <div className="flex flex-col items-center text-center max-w-4xl z-20">
          {/* About Heading */}
          <FadeIn delay={0} y={40} className="mb-10 sm:mb-14 md:mb-16">
            <h2 className="hero-heading font-black uppercase leading-none tracking-tight text-[clamp(3rem,12vw,160px)]">
              About me
            </h2>
          </FadeIn>

          {/* Character Opacity Scroll Reveal Text (linked to pinned parent scroll) */}
          <div className="max-w-[720px] mb-12 sm:mb-16 md:mb-20 px-4 text-center">
            <AnimatedText
              text={aboutText}
              progress={scrollYProgress}
              className="text-[#D7E2EA] font-medium leading-relaxed text-[clamp(1rem,1.8vw,1.35rem)] text-center"
            />
          </div>

          {/* Contact Trigger */}
          <FadeIn delay={0.2} y={20}>
            <ContactButton onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })} />
          </FadeIn>
        </div>
      </div>
    </div>
  );
};
