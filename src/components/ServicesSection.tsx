import React from 'react';
import { FadeIn } from './FadeIn';

interface ServiceItem {
  num: string;
  name: string;
  description: string;
}

const SERVICES: ServiceItem[] = [
  {
    num: "01",
    name: "3D Modeling",
    description: "Creation of detailed objects, characters, or environments tailored to specific client needs, ideal for games, products, and visualizations.",
  },
  {
    num: "02",
    name: "Rendering",
    description: "High-quality, photorealistic renders that showcase designs with custom lighting, textures, and materials to bring concepts to life.",
  },
  {
    num: "03",
    name: "Motion Design",
    description: "Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences.",
  },
  {
    num: "04",
    name: "Branding",
    description: "Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence.",
  },
  {
    num: "05",
    name: "Web Design",
    description: "Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience.",
  },
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="price"
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 w-full relative z-20"
    >
      <div className="max-w-5xl mx-auto flex flex-col">
        {/* Services Heading */}
        <h2 className="font-black uppercase text-center text-[#0C0C0C] text-[clamp(3rem,12vw,160px)] leading-none mb-16 sm:mb-20 md:mb-28">
          Services
        </h2>

        {/* List of Services */}
        <div className="flex flex-col border-t border-[rgba(12,12,12,0.15)]">
          {SERVICES.map((service, index) => (
            <FadeIn
              key={service.num}
              delay={index * 0.1}
              y={30}
              className="flex items-center gap-6 sm:gap-10 md:gap-16 border-b border-[rgba(12,12,12,0.15)] py-8 sm:py-10 md:py-12 text-left"
            >
              {/* Left Side: Large Number */}
              <div className="font-black text-[#0C0C0C] text-[clamp(3rem,10vw,140px)] leading-none select-none min-w-[70px] sm:min-w-[120px] md:min-w-[160px]">
                {service.num}
              </div>

              {/* Right Side: Stacked Name + Description */}
              <div className="flex flex-col flex-1">
                <h3 className="font-medium uppercase text-[#0C0C0C] text-[clamp(1rem,2.2vw,2.1rem)] mb-2">
                  {service.name}
                </h3>
                <p className="font-light leading-relaxed text-[#0C0C0C] text-[clamp(0.85rem,1.6vw,1.25rem)] opacity-60 max-w-2xl">
                  {service.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
