import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export interface VideoModalProject {
  number: string;
  name: string;
  category: string;
  description: string;
  skills: string[];
  youtubeId: string;
}

interface VideoModalProps {
  project: VideoModalProject | null;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="video-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-6 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} video player`}
        >
          <motion.div
            key="video-modal-content"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[24px] sm:rounded-[32px] border-2 border-[#D7E2EA]/30 bg-[#0C0C0C] p-4 sm:p-6 shadow-2xl flex flex-col gap-3 sm:gap-4"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 flex-shrink-0">
              <div className="flex flex-col gap-0.5">
                <span className="text-xs uppercase tracking-widest text-[#D7E2EA]/50">
                  {project.number} / {project.category}
                </span>
                <h3 className="text-lg sm:text-2xl font-medium uppercase tracking-wide text-[#D7E2EA]">
                  {project.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close video modal"
                className="rounded-full border border-[#D7E2EA]/30 p-2 text-[#D7E2EA] hover:bg-[#D7E2EA]/10 hover:border-[#D7E2EA] transition-colors duration-200 flex-shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 16:9 YouTube Player constrained to viewport height */}
            <div className="relative w-full max-w-[calc(58vh*16/9)] mx-auto aspect-video rounded-[16px] sm:rounded-[20px] overflow-hidden bg-black border border-[#D7E2EA]/15 flex-shrink-0">
              <iframe
                src={`https://www.youtube.com/embed/${project.youtubeId}?autoplay=1&rel=0`}
                title={project.name}
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>

            {/* Footer: Description + Skills */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 flex-shrink-0">
              <p className="text-xs sm:text-sm font-light text-[#D7E2EA]/75 leading-relaxed max-w-2xl">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-1.5 sm:gap-2 flex-shrink-0">
                {project.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[#D7E2EA]/25 bg-[#D7E2EA]/5 px-3 py-1 text-xs uppercase tracking-wider text-[#D7E2EA]/90"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
