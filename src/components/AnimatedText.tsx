import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = '', style }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const words = text.split(' ');
  
  // Calculate character indices to scale their animation intervals
  let charCount = 0;
  const wordsWithCharIndices = words.map((word) => {
    const chars = word.split('').map((char) => {
      const index = charCount;
      charCount++;
      return { char, index };
    });
    // Add character space offset
    charCount++;
    return { chars };
  });

  const totalChars = charCount;

  return (
    <p ref={containerRef} style={style} className={`flex flex-wrap justify-center text-center leading-relaxed select-none ${className}`}>
      {wordsWithCharIndices.map((wordData, wordIdx) => (
        <span key={wordIdx} className="inline-flex mr-[0.25em] whitespace-nowrap">
          {wordData.chars.map(({ char, index }) => (
            <Character
              key={index}
              char={char}
              index={index}
              total={totalChars}
              progress={scrollYProgress}
            />
          ))}
        </span>
      ))}
    </p>
  );
};

interface CharacterProps {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const Character: React.FC<CharacterProps> = ({ char, index, total, progress }) => {
  // Calculate relative active scroll interval for each letter
  const start = index / total;
  const end = Math.min(1, (index + 5) / total); // slight overlap for smooth fade transition

  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block">
      {/* Invisible placeholder for bounding size */}
      <span className="opacity-0 pointer-events-none">{char}</span>
      {/* Absolute positioned animated span */}
      <motion.span style={{ opacity }} className="absolute inset-0">
        {char}
      </motion.span>
    </span>
  );
};
