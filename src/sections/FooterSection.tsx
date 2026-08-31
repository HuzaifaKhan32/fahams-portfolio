import React from 'react';
import { ContactButton } from '../components/ContactButton';
import { FadeIn } from '../components/FadeIn';

const SOCIAL_LINKS = [
  { label: 'Instagram', href: '#' },
  { label: 'Behance', href: '#' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/faham-sheikh-077a342a8/' },
  { label: 'Twitter / X', href: '#' },
];

export const FooterSection: React.FC = () => {
  return (
    <footer
      id="contact"
      className="bg-[#0C0C0C] w-full px-5 sm:px-8 md:px-10 pt-20 sm:pt-24 md:pt-32 pb-10 relative z-10 border-t border-[#D7E2EA]/10"
    >
      <div className="max-w-7xl mx-auto flex flex-col gap-16 sm:gap-20 md:gap-28">

        {/* Top — CTA */}
        <div className="flex flex-col items-center text-center gap-8 sm:gap-10">
          <FadeIn delay={0} y={40}>
            <h2
              className="hero-heading font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.5rem, 10vw, 130px)' }}
            >
              Let&apos;s work
              <br />
              together
            </h2>
          </FadeIn>
          <FadeIn delay={0.2} y={20}>
            <p
              className="text-[#D7E2EA]/60 font-light uppercase tracking-wide leading-relaxed max-w-[480px]"
              style={{ fontSize: 'clamp(0.85rem, 1.5vw, 1.2rem)' }}
            >
              Ready to bring your vision to life? Let&apos;s create something extraordinary together.
            </p>
          </FadeIn>
          <FadeIn delay={0.35} y={20}>
            <ContactButton />
          </FadeIn>
        </div>

        {/* Middle — Email + Social */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-10 border-t border-[#D7E2EA]/10 pt-12">
          {/* Email */}
          <FadeIn delay={0.1} y={20}>
            <div className="flex flex-col gap-2">
              <span
                className="text-[#D7E2EA]/40 uppercase tracking-widest font-light"
                style={{ fontSize: 'clamp(0.7rem, 1vw, 0.9rem)' }}
              >
                Email
              </span>
              <a
                href="mailto:fahamsheikh27@gmail.com"
                className="text-[#D7E2EA] font-medium uppercase tracking-wide hover:opacity-70 transition-opacity duration-200"
                style={{ fontSize: 'clamp(1rem, 2vw, 1.5rem)' }}
              >
                fahamsheikh27@gmail.com
              </a>
            </div>
          </FadeIn>

          {/* Social Links */}
          <FadeIn delay={0.2} y={20}>
            <div className="flex flex-col gap-2">
              <span
                className="text-[#D7E2EA]/40 uppercase tracking-widest font-light"
                style={{ fontSize: 'clamp(0.7rem, 1vw, 0.9rem)' }}
              >
                Socials
              </span>
              <div className="flex flex-wrap gap-4 sm:gap-6">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-[#D7E2EA] font-medium uppercase tracking-wide hover:opacity-70 transition-opacity duration-200"
                    style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.1rem)' }}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>

        {/* Bottom — Copyright row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-[#D7E2EA]/10 pt-8 pb-4">
          <p
            className="text-[#D7E2EA]/30 font-light uppercase tracking-widest"
            style={{ fontSize: 'clamp(0.65rem, 1vw, 0.85rem)' }}
          >
            © {new Date().getFullYear()} Faham — 3D Creator. All rights reserved.
          </p>
          <p
            className="text-[#D7E2EA]/30 font-light uppercase tracking-widest"
            style={{ fontSize: 'clamp(0.65rem, 1vw, 0.85rem)' }}
          >
            Crafted with passion &amp; precision
          </p>
        </div>
      </div>
    </footer>
  );
};
