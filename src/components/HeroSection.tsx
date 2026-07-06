import React from 'react';
import { FadeIn } from './FadeIn';
import { ContactButton } from './ContactButton';
import { ThreeAvatar } from './ThreeAvatar';

export const HeroSection: React.FC = () => {
  return (
    <section className="h-screen flex flex-col justify-between relative overflow-hidden bg-[#0C0C0C] w-full select-none">
      {/* Top Navbar Spacer */}
      <div className="h-16 sm:h-20 w-full z-20" />

      {/* Hero Heading Container */}
      <div className="flex-1 flex items-center justify-center overflow-hidden w-full relative z-0 px-6 md:px-10 -mt-10 sm:-mt-14 md:-mt-16 lg:-mt-20">
        <div className="overflow-hidden w-full text-center">
          <FadeIn delay={0.15} y={40} as="h1" className="hero-main-title font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[13vw] sm:text-[14vw] md:text-[15vw] lg:text-[16vw] mt-6 sm:mt-4 md:-mt-5">
            ATHARVA
          </FadeIn>
        </div>
      </div>

      {/* Futuristic Workstation Illustration with 3D WebGL Avatar */}
      <div className="absolute left-1/2 -translate-x-1/2 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[500px] top-1/2 -translate-y-1/2 -mt-10 sm:-mt-14 md:-mt-16 lg:-mt-20 opacity-50 sm:opacity-90">
        <FadeIn delay={0.6} y={30}>
          <ThreeAvatar />
        </FadeIn>
      </div>

      {/* Bottom Bar containing Headline and Actions */}
      <div className="w-full px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 z-20">
        <FadeIn delay={0.35} y={20} className="max-w-[280px] sm:max-w-[380px] md:max-w-[440px] text-left">
          <span className="text-[#D7E2EA]/60 uppercase tracking-widest text-[clamp(0.65rem,1.2vw,1.1rem)] font-bold mb-1.5 block">
            FULL STACK DEVELOPER
          </span>
          <p className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-[clamp(0.7rem,1.1vw,1.25rem)]">
            Building scalable, secure and AI-powered web applications using Java, Spring Boot, React and Modern Cloud Technologies.
          </p>
        </FadeIn>
        
        <FadeIn delay={0.5} y={20} className="w-full md:w-auto flex flex-wrap gap-2.5 justify-start md:justify-end items-center">
          <ContactButton 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="!px-6 !py-2.5 sm:!px-8 sm:!py-3 text-xs font-semibold"
          />
          <a
            href="https://github.com/Atharva343"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#D7E2EA]/40 text-[#D7E2EA] font-medium uppercase tracking-widest text-[10px] sm:text-xs px-4 py-2.5 sm:px-6 sm:py-3.5 hover:bg-[#D7E2EA]/10 transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/atharva-m-19383b322/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#D7E2EA]/40 text-[#D7E2EA] font-medium uppercase tracking-widest text-[10px] sm:text-xs px-4 py-2.5 sm:px-6 sm:py-3.5 hover:bg-[#D7E2EA]/10 transition-colors"
          >
            LinkedIn
          </a>
        </FadeIn>
      </div>
    </section>
  );
};
