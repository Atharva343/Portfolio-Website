import React, { useEffect, useRef } from 'react';

interface TechPill {
  name: string;
  color: string;
}

const ROW1_TECH: TechPill[] = [
  { name: "Java", color: "bg-orange-500" },
  { name: "Spring Boot", color: "bg-green-500" },
  { name: "Spring MVC", color: "bg-emerald-500" },
  { name: "React", color: "bg-cyan-400" },
  { name: "Redux", color: "bg-purple-500" },
  { name: "Docker", color: "bg-blue-500" },
  { name: "MongoDB", color: "bg-green-600" },
  { name: "Git", color: "bg-zinc-400" },
  { name: "Azure", color: "bg-sky-400" },
  { name: "Kafka", color: "bg-rose-500" },
  { name: "Microservices", color: "bg-yellow-500" },
  { name: "Tailwind CSS", color: "bg-teal-400" },
  { name: "Node.js", color: "bg-lime-500" }
];

const ROW2_TECH: TechPill[] = [
  { name: "Spring Security", color: "bg-amber-500" },
  { name: "Spring AI", color: "bg-violet-500" },
  { name: "RAG", color: "bg-indigo-500" },
  { name: "Vercel AI SDK", color: "bg-zinc-100" },
  { name: "Hibernate", color: "bg-red-500" },
  { name: "Spring Data JPA", color: "bg-emerald-400" },
  { name: "REST APIs", color: "bg-yellow-400" },
  { name: "JWT", color: "bg-pink-500" },
  { name: "OAuth2", color: "bg-purple-400" },
  { name: "MySQL", color: "bg-sky-600" },
  { name: "Express.js", color: "bg-zinc-500" },
  { name: "WebSockets", color: "bg-orange-400" },
  { name: "Apache Kafka", color: "bg-rose-600" }
];

const tripledRow1 = [...ROW1_TECH, ...ROW1_TECH, ...ROW1_TECH];
const tripledRow2 = [...ROW2_TECH, ...ROW2_TECH, ...ROW2_TECH];

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = window.scrollY + rect.top;
      
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      // Row 1: Moves RIGHT: translateX(offset - 200)
      if (row1Ref.current) {
        row1Ref.current.style.transform = `translate3d(${offset - 200}px, 0px, 0px)`;
      }

      // Row 2: Moves LEFT: translateX(-(offset - 200))
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translate3d(${-(offset - 200)}px, 0px, 0px)`;
      }
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pt-24 sm:pt-32 pb-10 w-full overflow-hidden flex flex-col gap-5 select-none"
    >
      {/* Row 1 - Moves Right */}
      <div className="w-full overflow-hidden">
        <div
          ref={row1Ref}
          style={{ willChange: 'transform' }}
          className="flex gap-4 w-max"
        >
          {tripledRow1.map((tech, idx) => (
            <div
              key={`pill1-${idx}`}
              className="px-6 py-3.5 sm:px-8 sm:py-4.5 flex-shrink-0 rounded-full bg-[#121212]/40 border border-white/10 backdrop-blur-md text-[#D7E2EA] font-semibold text-sm sm:text-base uppercase tracking-wider flex items-center gap-3.5 shadow-[0_0_20px_rgba(255,255,255,0.02)] hover:border-white/20 transition-all duration-300"
            >
              {/* Organic glowing tech dot */}
              <div className="w-2.5 h-2.5 rounded-full relative flex items-center justify-center">
                <div className={`absolute inset-0 rounded-full ${tech.color} blur-[3px] opacity-75`} />
                <div className={`w-2.5 h-2.5 rounded-full ${tech.color} relative z-10`} />
              </div>
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 - Moves Left */}
      <div className="w-full overflow-hidden">
        <div
          ref={row2Ref}
          style={{ willChange: 'transform' }}
          className="flex gap-4 w-max"
        >
          {tripledRow2.map((tech, idx) => (
            <div
              key={`pill2-${idx}`}
              className="px-6 py-3.5 sm:px-8 sm:py-4.5 flex-shrink-0 rounded-full bg-[#121212]/40 border border-white/10 backdrop-blur-md text-[#D7E2EA] font-semibold text-sm sm:text-base uppercase tracking-wider flex items-center gap-3.5 shadow-[0_0_20px_rgba(255,255,255,0.02)] hover:border-white/20 transition-all duration-300"
            >
              {/* Organic glowing tech dot */}
              <div className="w-2.5 h-2.5 rounded-full relative flex items-center justify-center">
                <div className={`absolute inset-0 rounded-full ${tech.color} blur-[3px] opacity-75`} />
                <div className={`w-2.5 h-2.5 rounded-full ${tech.color} relative z-10`} />
              </div>
              <span>{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
