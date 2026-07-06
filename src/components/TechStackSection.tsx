import React from 'react';
import { FadeIn } from './FadeIn';
import { Terminal, Monitor, Server, Database, ShieldCheck, Cpu, GitBranch, Network, Sparkles } from 'lucide-react';

interface TechCategory {
  num: string;
  title: string;
  icon: React.ReactNode;
  techs: string[];
}

const TECH_CATEGORIES: TechCategory[] = [
  {
    num: "01",
    title: "Languages",
    icon: <Terminal className="w-6 h-6 sm:w-8 sm:h-8 text-[#0C0C0C]" />,
    techs: ["Java", "JavaScript"],
  },
  {
    num: "02",
    title: "Frontend",
    icon: <Monitor className="w-6 h-6 sm:w-8 sm:h-8 text-[#0C0C0C]" />,
    techs: ["HTML5", "CSS3", "React", "Tailwind CSS", "Redux", "Zustand"],
  },
  {
    num: "03",
    title: "Backend",
    icon: <Server className="w-6 h-6 sm:w-8 sm:h-8 text-[#0C0C0C]" />,
    techs: ["Spring", "Spring Boot", "Spring Security", "Spring MVC", "Node.js", "Express.js"],
  },
  {
    num: "04",
    title: "Database",
    icon: <Database className="w-6 h-6 sm:w-8 sm:h-8 text-[#0C0C0C]" />,
    techs: ["MySQL", "MongoDB"],
  },
  {
    num: "05",
    title: "Authentication",
    icon: <ShieldCheck className="w-6 h-6 sm:w-8 sm:h-8 text-[#0C0C0C]" />,
    techs: ["JWT", "OAuth2"],
  },
  {
    num: "06",
    title: "ORM",
    icon: <Cpu className="w-6 h-6 sm:w-8 sm:h-8 text-[#0C0C0C]" />,
    techs: ["Hibernate", "Spring Data JPA"],
  },
  {
    num: "07",
    title: "Cloud & DevOps",
    icon: <GitBranch className="w-6 h-6 sm:w-8 sm:h-8 text-[#0C0C0C]" />,
    techs: ["Git", "Azure", "Docker", "Postman"],
  },
  {
    num: "08",
    title: "Distributed Systems",
    icon: <Network className="w-6 h-6 sm:w-8 sm:h-8 text-[#0C0C0C]" />,
    techs: ["Apache Kafka", "WebSockets", "RESTful APIs", "Microservices"],
  },
  {
    num: "09",
    title: "Artificial Intelligence",
    icon: <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-[#0C0C0C]" />,
    techs: ["Spring AI", "RAG", "Vercel AI SDK"],
  },
];

export const TechStackSection: React.FC = () => {
  return (
    <section
      id="tech-stack"
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 w-full relative z-20"
    >
      <div className="max-w-5xl mx-auto flex flex-col">
        {/* Section Heading */}
        <h2 className="font-black uppercase text-center text-[#0C0C0C] text-[clamp(2.5rem,11vw,140px)] leading-none mb-16 sm:mb-20 md:mb-28">
          Tech Stack
        </h2>

        {/* Tech Rows list */}
        <div className="flex flex-col border-t border-[rgba(12,12,12,0.15)]">
          {TECH_CATEGORIES.map((cat, index) => (
            <FadeIn
              key={cat.num}
              delay={index * 0.08}
              y={30}
              className="flex items-center gap-4 sm:gap-10 md:gap-16 border-b border-[rgba(12,12,12,0.15)] py-6 sm:py-8 md:py-10 text-left"
            >
              {/* Left: Large Numeric Category Code */}
              <div className="font-black text-[#0C0C0C] text-[clamp(2rem,7vw,90px)] leading-none select-none min-w-[50px] sm:min-w-[90px] md:min-w-[120px]">
                {cat.num}
              </div>

              {/* Right: Icon, Title, Tech Pills */}
              <div className="flex flex-col flex-1">
                <div className="flex items-center gap-3 mb-3">
                  {cat.icon}
                  <h3 className="font-bold uppercase text-[#0C0C0C] text-[clamp(1rem,1.8vw,1.8rem)]">
                    {cat.title}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2 max-w-3xl">
                  {cat.techs.map((tech) => (
                    <span
                      key={tech}
                      className="px-3.5 py-1.5 rounded-full border border-black/10 bg-black/5 text-[#0C0C0C] text-[10px] sm:text-xs font-semibold tracking-wider uppercase hover:bg-black hover:text-white transition-all duration-300 cursor-default"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
