import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface CharacterSpanProps {
  char: string;
  start: number;
  end: number;
  scrollYProgress: MotionValue<number>;
}

const CharacterSpan: React.FC<CharacterSpanProps> = ({ char, start, end, scrollYProgress }) => {
  const opacity = useTransform(scrollYProgress, [start, end], [0.2, 1]);
  return (
    <span className="relative inline-block">
      <span className="opacity-0">{char}</span>
      <motion.span
        style={{ opacity }}
        className="absolute left-0 top-0 select-none"
      >
        {char}
      </motion.span>
    </span>
  );
};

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

  // Calculate global indices and ranges
  let charCount = 0;
  const wordObjects = words.map(word => {
    const chars = word.split('');
    const wordWithIndices = chars.map(char => {
      const index = charCount;
      charCount++;
      return { char, index };
    });
    // Add for space
    charCount++;
    return wordWithIndices;
  });

  const totalChars = charCount;

  return (
    <p ref={containerRef} className={className} style={style}>
      {wordObjects.map((wordChars, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap">
          {wordChars.map(({ char, index }) => {
            const start = index / totalChars;
            const end = Math.min(1, (index + 2.5) / totalChars); // Overlap for smoother transition
            return (
              <CharacterSpan
                key={index}
                char={char}
                start={start}
                end={end}
                scrollYProgress={scrollYProgress}
              />
            );
          })}
          {wordIdx < words.length - 1 && (
            <span className="inline-block">&nbsp;</span>
          )}
        </span>
      ))}
    </p>
  );
};
export default AnimatedText;
