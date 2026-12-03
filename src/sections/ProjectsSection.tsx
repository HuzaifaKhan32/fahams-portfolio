import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play } from 'lucide-react';
import { LiveProjectButton } from '../components/LiveProjectButton';
import { FadeIn } from '../components/FadeIn';
import { VideoModal, type VideoModalProject } from '../components/VideoModal';

interface ProjectItem extends VideoModalProject {
  thumbnailUrl?: string;
}

const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    name: 'Omore',
    category: '3D Animation',
    description:
      'A 3D product animation crafted in Blender, featuring dynamic motion and atmospheric lighting to highlight every detail.',
    skills: ['Blender', 'Animation', 'Lighting'],
    youtubeId: 'Vv8IG6ETbsw',
    thumbnailUrl: 'https://i.ytimg.com/vi/Vv8IG6ETbsw/hqdefault.jpg',
  },
  {
    number: '02',
    name: 'Character Animation',
    category: 'Character',
    description:
      'Full-pipeline 3D character animation in Blender—from custom modeling and detailed texturing to expressive movement, lighting, and final rendering.',
    skills: ['Blender', 'Modeling', 'Texturing', 'Animation', 'Lighting', 'Rendering'],
    youtubeId: 'n7AJgMlvsRo',
  },
  {
    number: '03',
    name: 'Ahmed Foods',
    category: 'Commercial',
    description:
      'Commercial 3D visualization for Ahmed Foods, combining custom product modeling, realistic surface texturing, and smooth animation.',
    skills: ['Modeling', 'Texturing', 'Animation'],
    youtubeId: '55Q6owAQDuk',
  },
  {
    number: '04',
    name: 'Good Light',
    category: '3D Visualization',
    description:
      'A 3D showcase for Good Light focused on precision modeling, rich material texturing, moody lighting, and photorealistic rendering.',
    skills: ['Modeling', 'Texturing', 'Lighting', 'Rendering'],
    youtubeId: 'gI91A0gIlus',
  },
];

const totalCards = PROJECTS.length;

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: VideoModalProject) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, onSelect }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [thumbSrc, setThumbSrc] = useState(
    project.thumbnailUrl ?? `https://i.ytimg.com/vi/${project.youtubeId}/maxresdefault.jpg`
  );

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start start', 'end start'],
  });

  const targetScale = 1 - (totalCards - 1 - index) * 0.05;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  const stickyTop = 96 + index * 24;

  return (
    <div
      ref={cardRef}
      className="min-h-[75vh] lg:h-[85vh]"
      style={{ position: 'sticky', top: `${stickyTop}px` }}
    >
      <motion.div
        style={{ scale, transformOrigin: 'top center' }}
        className="w-full h-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-5 sm:p-6 md:p-8 flex flex-col gap-4 sm:gap-6 overflow-hidden"
      >
        {/* Top Row */}
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <span
              className="hero-heading font-black leading-none select-none"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 108px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-[#D7E2EA]/50 uppercase tracking-widest font-light text-xs sm:text-sm">
                {project.category}
              </span>
              <span
                className="text-[#D7E2EA] font-medium uppercase tracking-wide leading-tight"
                style={{ fontSize: 'clamp(1.1rem, 2.5vw, 2rem)' }}
              >
                {project.name}
              </span>
            </div>
          </div>
          <LiveProjectButton label="Watch Video" onClick={() => onSelect(project)} />
        </div>

        {/* Main Content: Details + Clickable Thumbnail */}
        <div className="flex flex-col lg:flex-row gap-5 sm:gap-6 flex-1 min-h-0">
          {/* Left: Description & Skills */}
          <div className="lg:w-[38%] flex-shrink-0 flex flex-col justify-between gap-4 sm:gap-6 lg:py-2">
            <div className="flex flex-col gap-4">
              <p
                className="font-light text-[#D7E2EA]/80 leading-relaxed"
                style={{ fontSize: 'clamp(0.9rem, 1.35vw, 1.15rem)' }}
              >
                {project.description}
              </p>

              {/* Skills */}
              <div className="flex flex-col gap-2.5">
                <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/45">
                  Skills Used
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-[#D7E2EA]/30 bg-[#D7E2EA]/5 px-3.5 py-1.5 text-xs sm:text-sm uppercase tracking-wider text-[#D7E2EA]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <p className="hidden lg:block text-xs uppercase tracking-widest text-[#D7E2EA]/40">
              Click thumbnail to play video
            </p>
          </div>

          {/* Right: YouTube Thumbnail */}
          <button
            type="button"
            onClick={() => onSelect(project)}
            aria-label={`Play ${project.name} video`}
            className="group relative flex-1 min-h-[220px] lg:min-h-0 w-full rounded-[24px] sm:rounded-[32px] md:rounded-[40px] overflow-hidden border border-[#D7E2EA]/20 bg-black focus:outline-none focus:ring-2 focus:ring-[#D7E2EA]"
          >
            <img
              src={thumbSrc}
              alt={`${project.name} video thumbnail`}
              onLoad={(e) => {
                const fallback = `https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg`;
                if (e.currentTarget.naturalWidth <= 120 && thumbSrc !== fallback) {
                  setThumbSrc(fallback);
                }
              }}
              onError={() => {
                const fallback = `https://i.ytimg.com/vi/${project.youtubeId}/hqdefault.jpg`;
                if (thumbSrc !== fallback) {
                  setThumbSrc(fallback);
                }
              }}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/45 transition-colors duration-300 flex items-center justify-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#D7E2EA] bg-[#0C0C0C]/70 backdrop-blur-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                <Play className="w-7 h-7 sm:w-8 sm:h-8 text-[#D7E2EA] fill-[#D7E2EA] ml-1" />
              </div>
            </div>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export const ProjectsSection: React.FC = () => {
  const [activeProject, setActiveProject] = useState<VideoModalProject | null>(null);

  return (
    <section
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 z-10 relative px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-32"
    >
      {/* Heading */}
      <FadeIn delay={0} y={40} className="text-center mb-16 sm:mb-20 md:mb-28">
        <h2
          className="hero-heading font-black uppercase leading-none tracking-tight"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Projects
        </h2>
      </FadeIn>

      {/* Cards — each is sticky with its own scroll tracker */}
      <div className="relative flex flex-col gap-6 sm:gap-8">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            onSelect={setActiveProject}
          />
        ))}
      </div>

      {/* Video Player Modal */}
      <VideoModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
};
