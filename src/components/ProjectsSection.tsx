import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github } from 'lucide-react';

interface ProjectData {
  num: string;
  category: string;
  name: string;
  description: string;
  stack: string[];
  github: string;
  img: string;
}

const PROJECTS: ProjectData[] = [
  {
    num: "01",
    category: "Full Stack",
    name: "SmartCity",
    description: "Professional Civic Complaint Portal with GPS location, interactive maps, real-time analytics, complaint heatmaps, Cloudinary uploads, role-based authentication and admin dashboard.",
    stack: ["React", "Tailwind", "Spring Boot", "Spring Security", "MongoDB", "JWT", "Leaflet"],
    github: "https://github.com/Atharva343/SmartCity",
    img: "/smartcity_dashboard.png"
  },
  {
    num: "02",
    category: "AI / LLM",
    name: "Interview AI",
    description: "AI-powered interview preparation platform that analyzes resumes against job descriptions using Google Gemini via Spring AI to generate match scores, skill gaps, interview questions, personalized roadmaps and ATS resumes.",
    stack: ["React", "Spring Boot", "Spring AI", "Spring Security", "JWT", "MySQL"],
    github: "https://github.com/Atharva343/Spring-Ai-Interview-Helper",
    img: "/interview_ai_dashboard.png"
  },
  {
    num: "03",
    category: "Full Stack",
    name: "TurfMate",
    description: "Sports turf booking platform featuring interactive maps, ticket management, JWT authentication, player matching and real-time booking workflows.",
    stack: ["React", "Express", "Node", "MongoDB", "Tailwind", "Leaflet"],
    github: "https://github.com/Atharva343/TurfMate",
    img: "/turfmate_dashboard.png"
  }
];

interface CardProps {
  project: ProjectData;
  index: number;
  totalCards: number;
}

const ProjectCard: React.FC<CardProps> = ({ project, index, totalCards }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={containerRef}
      className="sticky w-full h-[85vh] flex items-center justify-center"
      style={{
        top: `calc(6rem + ${index * 28}px)`,
      }}
    >
      <motion.div
        style={{
          scale,
        }}
        className="w-full h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 flex flex-col justify-between shadow-2xl overflow-hidden"
      >
        {/* Top Row Info */}
        <div className="flex flex-row justify-between items-center w-full gap-4 mb-4">
          <div className="flex items-center gap-4 sm:gap-6 text-left">
            <div className="font-black text-[#D7E2EA] text-[clamp(2.2rem,6vw,80px)] leading-none select-none">
              {project.num}
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] sm:text-xs uppercase tracking-widest text-[#D7E2EA]/60 font-light">
                {project.category}
              </span>
              <h3 className="font-bold uppercase text-[#D7E2EA] text-[clamp(1.1rem,1.8vw,1.8rem)] leading-none mt-1">
                {project.name}
              </h3>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center sm:self-center">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-semibold uppercase tracking-widest text-[10px] sm:text-xs px-5 py-2 sm:px-6 sm:py-2.5 hover:bg-[#D7E2EA]/10 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Github className="w-3.5 h-3.5" /> Source
            </a>
          </div>
        </div>

        {/* Project Description & Tech Stack Badges */}
        <div className="w-full text-left mb-4 sm:mb-6">
          <p className="text-[#D7E2EA]/85 text-xs sm:text-sm md:text-base font-light max-w-4xl mb-3 leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded border border-[#D7E2EA]/15 bg-[#D7E2EA]/5 text-[#D7E2EA]/70 text-[9px] sm:text-[10px] uppercase font-mono tracking-wider"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Row - Two Column Image Grid showing Crops of SaaS/AI designs */}
        <div className="grid grid-cols-1 md:grid-cols-10 gap-4 sm:gap-6 flex-1 min-h-0 items-stretch overflow-hidden">
          {/* Left Column (40% width) - 2 Stacked Image modules (hidden on mobile) */}
          <div className="hidden md:flex md:col-span-4 flex-col gap-4 sm:gap-6 justify-between h-full">
            <div className="w-full overflow-hidden rounded-[30px] sm:rounded-[40px] md:rounded-[50px] flex-shrink-0">
              <img
                src={project.img}
                alt={`${project.name} stats crop`}
                className="w-full object-cover rounded-[30px] sm:rounded-[40px] md:rounded-[50px] pointer-events-none"
                style={{ height: 'clamp(110px, 14vw, 190px)', objectPosition: 'top' }}
              />
            </div>
            <div className="w-full overflow-hidden rounded-[30px] sm:rounded-[40px] md:rounded-[50px] flex-grow">
              <img
                src={project.img}
                alt={`${project.name} analytics crop`}
                className="w-full h-full object-cover rounded-[30px] sm:rounded-[40px] md:rounded-[50px] pointer-events-none"
                style={{ height: 'clamp(140px, 18vw, 290px)', objectPosition: 'bottom' }}
              />
            </div>
          </div>

          {/* Right Column (60% width on desktop, full width on mobile) - 1 Tall Image module */}
          <div className="col-span-1 md:col-span-6 overflow-hidden rounded-[20px] sm:rounded-[30px] md:rounded-[50px] w-full h-full flex items-stretch min-h-[150px]">
            <img
              src={project.img}
              alt={`${project.name} full mockup`}
              className="w-full h-full object-cover rounded-[20px] sm:rounded-[30px] md:rounded-[50px] pointer-events-none"
              style={{ objectPosition: 'top' }}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 pt-20 sm:pt-24 md:pt-32 pb-32 px-5 sm:px-8 md:px-10 z-30 relative overflow-hidden w-full"
    >
      <div className="max-w-6xl mx-auto flex flex-col items-center">
        {/* Section Heading (Singular as specified) */}
        <h2 className="hero-heading font-black uppercase text-center text-[clamp(2.5rem,11vw,140px)] leading-none mb-16 sm:mb-20 md:mb-28">
          Project
        </h2>

        {/* Cards Stacking Area */}
        <div className="w-full flex flex-col gap-24 sm:gap-32">
          {PROJECTS.map((project, index) => (
            <ProjectCard
              key={project.num}
              project={project}
              index={index}
              totalCards={PROJECTS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
