import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';

interface CharacterProps {
  char: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}

const Character: React.FC<CharacterProps> = ({ char, index, total, progress }) => {
  // Let each character start fading in based on its index relative to the total character length
  // We compress the active animation window slightly (e.g. 0.8 of the total scroll) and give each character
  // a duration of 0.2 of the progress so that characters fade in smoothly with overlapping transitions.
  const start = (index / total) * 0.8;
  const end = start + 0.2;
  const opacity = useTransform(progress, [start, end], [0.2, 1]);

  return (
    <span className="relative inline-block">
      {/* Invisible placeholder for maintaining layout/width */}
      <span className="opacity-0 select-none pointer-events-none">
        {char === ' ' ? '\u00A0' : char}
      </span>
      {/* Absolute positioned span that animates opacity */}
      <motion.span
        style={{ opacity }}
        className="absolute left-0 top-0 select-none"
      >
        {char === ' ' ? '\u00A0' : char}
      </motion.span>
    </span>
  );
};

interface AnimatedTextProps {
  text: string;
  className?: string;
  progress?: MotionValue<number>;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text, className = '', progress }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);

  const { scrollYProgress: localProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.8', 'end 0.2'],
  });

  const activeProgress = progress || localProgress;

  // Split by spaces to group characters in words so words do not wrap awkwardly
  const words = text.split(' ');

  // Compute total characters and assign unique global indices
  let globalIndex = 0;
  const processedWords = words.map((word, wordIdx) => {
    const chars = word.split('');
    const charsWithIndices = chars.map((char) => {
      const idx = globalIndex;
      globalIndex += 1;
      return { char, idx };
    });

    const isLastWord = wordIdx === words.length - 1;
    let spaceIdx = -1;
    if (!isLastWord) {
      spaceIdx = globalIndex;
      globalIndex += 1;
    }

    return {
      charsWithIndices,
      hasTrailingSpace: !isLastWord,
      spaceIdx,
    };
  });

  const totalChars = globalIndex;

  return (
    <p ref={containerRef} className={className}>
      {processedWords.map((wordData, wordIdx) => (
        <span key={wordIdx} className="inline-block whitespace-nowrap">
          {wordData.charsWithIndices.map((c) => (
            <Character
              key={c.idx}
              char={c.char}
              index={c.idx}
              total={totalChars}
              progress={activeProgress}
            />
          ))}
          {wordData.hasTrailingSpace && (
            <Character
              key={wordData.spaceIdx}
              char=" "
              index={wordData.spaceIdx}
              total={totalChars}
              progress={activeProgress}
            />
          )}
        </span>
      ))}
    </p>
  );
};
