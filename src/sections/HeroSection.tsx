import React from 'react';
import { ContactButton } from '../components/ContactButton';
import { Magnet } from '../components/Magnet';
import { motion } from 'framer-motion';

const fadeVariants = {
  hidden: (custom: { x: number; y: number }) => ({ opacity: 0, x: custom.x, y: custom.y }),
  visible: { opacity: 1, x: 0, y: 0 },
};

export const HeroSection: React.FC = () => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative h-screen w-full flex flex-col overflow-x-clip bg-[#0C0C0C]">
      {/* 1. Navbar */}
      <motion.nav
        custom={{ x: 0, y: -20 }}
        initial="hidden"
        animate="visible"
        variants={fadeVariants}
        transition={{ delay: 0, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
        className="w-full flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8 z-20 relative"
      >
        <div className="flex justify-between w-full border-b border-[#D7E2EA]/10 pb-4">
          {['About', 'Price', 'Projects', 'Contact'].map((label) => (
            <a
              key={label}
              onClick={() => scrollToSection(label === 'Price' ? 'services' : label.toLowerCase())}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] cursor-pointer hover:opacity-70 transition-opacity duration-200"
            >
              {label}
            </a>
          ))}
        </div>
      </motion.nav>

      {/* 2. Hero Heading — sits in the layout flow, pushing content */}
      <div className="relative flex-1 flex flex-col justify-between">
        {/* Heading */}
        <div className="overflow-hidden w-full text-center mt-6 sm:mt-4 md:-mt-5 px-0 z-10 relative">
          <motion.h1
            custom={{ x: 0, y: 40 }}
            initial="hidden"
            animate="visible"
            variants={fadeVariants}
            transition={{ delay: 0.15, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full select-none text-[11.5vw] sm:text-[12.5vw] md:text-[13.5vw] lg:text-[15vw]"
          >
            Hi, i&apos;m faham
          </motion.h1>
        </div>

        {/* 3. Portrait — starts at 45% down so it clears the heading */}
        <motion.div
          custom={{ x: 0, y: 30 }}
          initial="hidden"
          animate="visible"
          variants={fadeVariants}
          transition={{ delay: 0.6, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          className="absolute bottom-0 left-0 right-0 flex justify-center items-end z-10 pointer-events-none sm:pointer-events-auto"
          style={{ top: 'clamp(42%, 48%, 52%)' }}
        >
          <div className="w-[240px] sm:w-[300px] md:w-[320px] lg:w-[360px]">
            <Magnet
              padding={150}
              strength={3}
              activeTransition="transform 0.3s ease-out"
              inactiveTransition="transform 0.6s ease-in-out"
              className="w-full"
            >
              <img
                src="https://shrug-person-78902957.figma.site/_components/v2/d24c01ad3a56fc65e942a1f501eb73db42d7cf9a/Rectangle_40443.81459862.png"
                alt="Jack Portrait"
                className="w-full h-auto object-contain select-none pointer-events-none"
                style={{ filter: 'drop-shadow(0 10px 40px rgba(0,0,0,0.6))' }}
              />
            </Magnet>
          </div>
        </motion.div>

        {/* 4. Bottom bar */}
        <div className="w-full px-6 md:px-10 pb-7 sm:pb-8 md:pb-10 flex justify-between items-end z-20 relative">
          <motion.div
            custom={{ x: 0, y: 20 }}
            initial="hidden"
            animate="visible"
            variants={fadeVariants}
            transition={{ delay: 0.35, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
            className="max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
          >
            <p
              className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug text-left"
              style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
            >
              a 3d creator driven by crafting striking and unforgettable projects
            </p>
          </motion.div>

          <motion.div
            custom={{ x: 0, y: 20 }}
            initial="hidden"
            animate="visible"
            variants={fadeVariants}
            transition={{ delay: 0.5, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <ContactButton onClick={() => scrollToSection('contact')} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
