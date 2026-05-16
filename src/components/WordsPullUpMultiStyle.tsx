import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '../lib/utils';

interface TextSegment {
  text: string;
  className?: string;
}

interface WordsPullUpMultiStyleProps {
  segments: TextSegment[];
  containerClassName?: string;
}

export function WordsPullUpMultiStyle({ segments, containerClassName }: WordsPullUpMultiStyleProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true });

  return (
    <div ref={containerRef} className={cn('flex flex-wrap justify-center gap-y-2', containerClassName)}>
      {segments.map((segment, segmentIndex) => {
        const words = segment.text.split(' ');
        return (
          <span key={segmentIndex} className={cn('inline-flex flex-wrap', segment.className)}>
            {words.map((word, wordIndex) => {
              // Calculate global index for staggered delay
              const previousWordsCount = segments
                .slice(0, segmentIndex)
                .reduce((acc, seg) => acc + seg.text.split(' ').length, 0);
              const globalIndex = previousWordsCount + wordIndex;

              const isLastWordInSegment = wordIndex === words.length - 1;
              const isLastSegment = segmentIndex === segments.length - 1;
              const addSpace = !(isLastWordInSegment && isLastSegment);

              return (
                <motion.span
                  key={globalIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={isInView ? { y: 0, opacity: 1 } : { y: 20, opacity: 0 }}
                  transition={{
                    delay: globalIndex * 0.08,
                    duration: 0.5,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="inline-block"
                  style={{ marginRight: addSpace ? '0.25em' : '0' }}
                >
                  {word}
                </motion.span>
              );
            })}
          </span>
        );
      })}
    </div>
  );
}
