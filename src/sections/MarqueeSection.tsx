import React, { useRef, useEffect } from 'react';

const ROW1_IMAGES = [
  "https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif",
  "https://motionsites.ai/assets/hero-codenest-preview-Cgppc2qV.gif",
  "https://motionsites.ai/assets/hero-vex-ventures-preview-BczMFIiw.gif",
  "https://motionsites.ai/assets/hero-stellar-ai-v2-preview-DjvxjG3C.gif",
  "https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif",
  "https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif",
  "https://motionsites.ai/assets/hero-vitara-preview-Cjz2QYyU.gif",
  "https://motionsites.ai/assets/hero-terra-preview-BFjrCr7T.gif",
  "https://motionsites.ai/assets/hero-skyelite-preview-DHaZIgUv.gif",
  "https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif",
  "https://motionsites.ai/assets/hero-designpro-preview-D8c5_een.gif",
];

const ROW2_IMAGES = [
  "https://motionsites.ai/assets/hero-stellar-ai-preview-D3HL6bw1.gif",
  "https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif",
  "https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif",
  "https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif",
  "https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif",
  "https://motionsites.ai/assets/hero-planet-orbit-preview-DWAP8Z1P.gif",
  "https://motionsites.ai/assets/hero-new-era-preview-CocuDUm9.gif",
  "https://motionsites.ai/assets/hero-wealth-preview-B70idl_u.gif",
  "https://motionsites.ai/assets/hero-luminex-preview-CxOP7ce6.gif",
  "https://motionsites.ai/assets/hero-celestia-preview-0yO3jXO8.gif",
];

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  // Triple the lists for seamless horizontal overflow coverage
  const row1Items = [...ROW1_IMAGES, ...ROW1_IMAGES, ...ROW1_IMAGES];
  const row2Items = [...ROW2_IMAGES, ...ROW2_IMAGES, ...ROW2_IMAGES];

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !row1Ref.current || !row2Ref.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top + window.scrollY;

      // Scroll offset formula:
      // (window.scrollY - sectionTop + window.innerHeight) * 0.3
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      const x1 = offset - 200;
      const x2 = -(offset - 200);

      // Perform direct DOM mutation for optimal scroll rendering performance
      row1Ref.current.style.transform = `translate3d(${x1}px, 0, 0)`;
      row2Ref.current.style.transform = `translate3d(${x2}px, 0, 0)`;
    };

    // Initialize layout offsets
    handleScroll();

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] w-full overflow-hidden pt-24 sm:pt-32 md:pt-40 pb-10 flex flex-col gap-3"
    >
      {/* Row 1: Moves right on scroll */}
      <div className="w-full overflow-visible">
        <div
          ref={row1Ref}
          className="flex gap-3 w-max transition-transform duration-75 ease-out"
          style={{ willChange: 'transform' }}
        >
          {row1Items.map((src, index) => (
            <img
              key={`row1-${index}`}
              src={src}
              alt={`Marquee Row 1 Tile ${index}`}
              className="w-[420px] h-[270px] flex-shrink-0 rounded-2xl object-cover select-none pointer-events-none"
              loading="lazy"
            />
          ))}
        </div>
      </div>

      {/* Row 2: Moves left on scroll */}
      <div className="w-full overflow-visible">
        <div
          ref={row2Ref}
          className="flex gap-3 w-max transition-transform duration-75 ease-out"
          style={{ willChange: 'transform' }}
        >
          {row2Items.map((src, index) => (
            <img
              key={`row2-${index}`}
              src={src}
              alt={`Marquee Row 2 Tile ${index}`}
              className="w-[420px] h-[270px] flex-shrink-0 rounded-2xl object-cover select-none pointer-events-none"
              loading="lazy"
            />
          ))}
        </div>
      </div>
    </section>
  );
};
