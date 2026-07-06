import React from 'react';
import { FadeIn } from './FadeIn';
import { Calendar, Briefcase, ChevronRight } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section
      id="experience"
      className="bg-[#0C0C0C] text-[#D7E2EA] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 pt-20 sm:pt-24 md:pt-32 pb-20 px-5 sm:px-8 md:px-10 z-20 relative w-full overflow-hidden"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="hero-heading font-black uppercase text-center text-[clamp(2.5rem,11vw,140px)] leading-none mb-16 sm:mb-20 md:mb-28">
          Experience
        </h2>

        {/* Experience Timeline Card */}
        <FadeIn delay={0.1} y={30} className="w-full">
          <div className="rounded-[40px] sm:rounded-[50px] border-2 border-[#D7E2EA]/30 bg-[#121212]/50 p-6 sm:p-10 md:p-14 flex flex-col md:flex-row gap-8 md:gap-16 hover:border-[#D7E2EA]/60 transition-colors duration-500 text-left items-start md:items-center justify-between">
            {/* Left Column: Role, Date & Company */}
            <div className="flex flex-col md:w-1/3 border-b md:border-b-0 md:border-r border-[#D7E2EA]/10 pb-6 md:pb-0 md:pr-12 justify-between">
              <div>
                <span className="text-[#D7E2EA]/50 uppercase tracking-widest text-[10px] sm:text-xs font-semibold block mb-2">
                  Internship
                </span>
                <h3 className="font-bold text-xl sm:text-2xl md:text-3xl text-white uppercase tracking-tight leading-tight">
                  Software Developer Intern
                </h3>
                <span className="font-medium text-base sm:text-lg text-cyan-400 mt-2 block">
                  Nebula Technology
                </span>
              </div>
              <div className="flex items-center gap-2 mt-8 text-xs sm:text-sm text-[#D7E2EA]/60">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <span>January 2026 – June 2026</span>
              </div>
            </div>

            {/* Right Column: Responsibilities */}
            <div className="flex flex-col md:w-2/3 gap-6 w-full">
              <h4 className="text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#D7E2EA]/60 flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-orange-400" /> Key Responsibilities & Contributions
              </h4>
              <ul className="flex flex-col gap-4">
                {[
                  "Built scalable, thread-safe REST APIs using Spring Boot, ensuring high throughput and robust request-response mapping.",
                  "Developed structured Java backend services conforming to layered architecture principles (controllers, service layers, repositories).",
                  "Worked on containerized Microservices architecture, establishing secure routing and stateless token management.",
                  "Integrated Apache Kafka message brokers to enable event-driven communication and asynchronous data streaming between services.",
                  "Developed modern React frontend interfaces with Redux Toolkit for complex web state management and synchronization.",
                  "Collaborated with cross-functional development teams utilizing Git workflows, code reviews, and clean merging strategies.",
                  "Optimized backend application execution, database queries, and REST endpoints to reduce API response latency.",
                  "Participated actively in Agile software development lifecycles, including daily standups and bi-weekly sprint planning."
                ].map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm md:text-base leading-relaxed text-[#D7E2EA]/85">
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0 mt-0.5 sm:mt-1" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};
