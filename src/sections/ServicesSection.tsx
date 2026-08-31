import React from 'react';
import { FadeIn } from '../components/FadeIn';

interface SkillItem {
  num: string;
  name: string;
  desc: string;
}

const SKILLS_DATA: SkillItem[] = [
  {
    num: "01",
    name: "Modeling",
    desc: "Creation of detailed 3D objects, characters, hard-surface models, and immersive environments tailored for games, products, and cinematic visualizations."
  },
  {
    num: "02",
    name: "Texturing",
    desc: "High-fidelity PBR texture authoring, photorealistic and stylized materials, UV unwrapping, and surface details that bring 3D assets to life."
  },
  {
    num: "03",
    name: "Animation",
    desc: "Dynamic keyframe animation, character rigging, motion design, and physics simulation that deliver fluid movement and compelling visual storytelling."
  },
  {
    num: "04",
    name: "Lighting",
    desc: "Cinematic lighting setups, volumetric atmosphere, realistic shadows, and photorealistic rendering that establish mood and visual depth."
  }
];

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-20"
    >
      <div className="w-full max-w-5xl mx-auto flex flex-col">
        {/* Skills Heading */}
        <FadeIn delay={0} y={40} className="w-full text-center mb-16 sm:mb-20 md:mb-28">
          <h2
            className="font-black uppercase tracking-tight text-[#0C0C0C]"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            Skills
          </h2>
        </FadeIn>

        {/* Skills List */}
        <div className="w-full border-t border-[rgba(12,12,12,0.15)] flex flex-col">
          {SKILLS_DATA.map((item, index) => (
            <FadeIn
              key={item.num}
              delay={index * 0.1}
              y={30}
              className="border-b border-[rgba(12,12,12,0.15)] py-8 sm:py-10 md:py-12 flex items-center gap-6 sm:gap-10 md:gap-16 w-full text-left"
            >
              {/* Number (Left) */}
              <div
                className="font-black text-[#0C0C0C] flex-shrink-0 select-none leading-none min-w-[70px] sm:min-w-[120px] md:min-w-[160px]"
                style={{ fontSize: 'clamp(2.5rem, 10vw, 140px)' }}
              >
                {item.num}
              </div>

              {/* Name & Desc (Right Stack) */}
              <div className="flex flex-col flex-grow gap-2 sm:gap-3">
                <h3
                  className="font-medium uppercase tracking-wide text-[#0C0C0C] leading-tight"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {item.name}
                </h3>
                <p
                  className="font-light text-[#0C0C0C] opacity-60 leading-relaxed max-w-2xl"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {item.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
