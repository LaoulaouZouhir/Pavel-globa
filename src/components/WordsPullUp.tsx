import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '../lib/utils';

interface WordsPullUpProps {
  text: string;
  className?: string;
  showAsterisk?: boolean;
}

export function WordsPullUp({ text, className, showAsterisk }: WordsPullUpProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });

  const words = text.split(' ');

  return (
    <div ref={containerRef} className={cn('flex flex-wrap', className)}>
      {words.map((word, i) => {
        const isLastWord = i === words.length - 1;
        // Check if the word ends with "a" (ignoring case or punctuation if needed, but "Prisma" is simple)
        const endsWithA = word.toLowerCase().endsWith('l');

        return (
          <motion.div
            key={i}
            initial={{ y: 20, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
            transition={{
              delay: i * 0.08,
              duration: 0.5,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="mr-[0.25em] relative inline-block"
            style={{ paddingRight: isLastWord && showAsterisk && endsWithA ? '0.2em' : 0 }}
          >
            {word}
            {isLastWord && showAsterisk && endsWithA && (
              <span className="absolute top-[0.65em] -right-[0.3em] text-[0.31em]">
                *
              </span>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
