import React, { useState, useEffect } from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { AboutSection } from './components/AboutSection';
import { TechStackSection } from './components/TechStackSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { ArrowUp, Menu, X } from 'lucide-react';

// Scroll spy hook to detect the active section ID as user scrolls
const useScrollSpy = (ids: string[], offset = 160) => {
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveId(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [ids, offset]);

  return activeId;
};

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const activeId = useScrollSpy(['about', 'tech-stack', 'projects', 'experience', 'contact']);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'tech-stack', label: 'Tech Stack' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#0C0C0C] text-[#D7E2EA] overflow-x-clip flex flex-col font-kanit">
      
      {/* 1. Global fixed scroll-spy Navigation Header */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 flex justify-between items-center px-6 md:px-10 py-5 sm:py-6 ${
          isScrolled
            ? 'backdrop-blur-md bg-[#0C0C0C]/80 border-b border-white/5 py-4'
            : 'bg-transparent'
        }`}
      >
        <a 
          href="#"
          onClick={(e) => { e.preventDefault(); scrollToTop(); }}
          className="text-[#D7E2EA] font-extrabold uppercase tracking-widest text-sm sm:text-base md:text-lg hover:opacity-85 transition-opacity"
        >
          Atharva
        </a>

        {/* Desktop Navigation Header */}
        <nav className="hidden md:flex gap-6 lg:gap-10 items-center justify-end">
          {navLinks.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`uppercase tracking-wider text-xs md:text-sm font-semibold transition-all duration-300 relative py-1 ${
                  isActive
                    ? 'text-cyan-400 scale-105'
                    : 'text-[#D7E2EA]/60 hover:text-[#D7E2EA]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-cyan-400 rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-[#D7E2EA] hover:text-white transition-colors focus:outline-none z-50 p-2"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Mobile Navigation Drawer Overlay */}
        {isMobileMenuOpen && (
          <div className="fixed inset-0 bg-[#0C0C0C]/98 backdrop-blur-md z-40 flex flex-col items-center justify-center md:hidden transition-all duration-300">
            <nav className="flex flex-col gap-8 items-center">
              {navLinks.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      handleNavClick(e, link.id);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`uppercase tracking-widest text-lg font-bold transition-all duration-300 ${
                      isActive ? 'text-cyan-400 scale-105' : 'text-[#D7E2EA]/70 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      {/* 2. Hero Section */}
      <HeroSection />

      {/* 3. Marquee Section */}
      <MarqueeSection />

      {/* 4. About Section (Pinned text reveal) */}
      <AboutSection />

      {/* 5. Tech Stack Section */}
      <TechStackSection />

      {/* 6. Experience Section */}
      <ExperienceSection />

      {/* 7. Projects Section */}
      <ProjectsSection />

      {/* 8. Contact Section */}
      <ContactSection />

      {/* 9. Minimal Footer */}
      <footer className="bg-[#0C0C0C] py-8 px-6 border-t border-[#D7E2EA]/5 flex justify-between items-center text-xs text-[#D7E2EA]/40 z-40 relative select-none">
        <p>© {new Date().getFullYear()} ATHARVA MORE. ALL RIGHTS RESERVED.</p>
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 uppercase tracking-widest text-[10px] hover:text-white transition-colors duration-200 cursor-pointer group"
        >
          Back to Top
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300" />
        </button>
      </footer>
    </div>
  );
}

export default App;
