import { motion } from 'framer-motion';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';

export function Testimonials() {
  const headerSegments = [
    { text: "Forged by", className: "text-gray-500 block w-full text-center" },
    { text: "Results.", className: "text-primary block w-full text-center font-serif italic mt-2" }
  ];

  const testimonials = [
    {
      quote: "Primal completely rewired my approach to training. It's not just physical conditioning; it's mental armor. I've never been stronger.",
      name: "David K.",
      role: "Triathlete"
    },
    {
      quote: "The detail in the form analysis and programming is unmatched. They stripped away the junk volume and focused entirely on power output.",
      name: "Sarah M.",
      role: "Powerlifter"
    },
    {
      quote: "I thought I knew my limits until I started here. The coaches hold you to a standard you didn't know you were capable of reaching.",
      name: "James T.",
      role: "Executive"
    }
  ];

  return (
    <section className="bg-black py-24 md:py-32 px-4 md:px-6 relative border-t border-white/5">
      <div className="absolute inset-0 bg-noise opacity-[0.1] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="mb-16 md:mb-24 flex flex-col items-center">
          <div className="text-4xl sm:text-5xl md:text-6xl font-normal w-full max-w-4xl">
            <WordsPullUpMultiStyle segments={headerSegments} containerClassName="flex-col items-center justify-center" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#101010] p-8 md:p-10 rounded-3xl border border-white/5 flex flex-col justify-between"
            >
              <div className="mb-8">
                <svg className="w-8 h-8 text-primary/30 mb-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-[#E1E0CC] text-lg lg:text-xl font-medium leading-relaxed">
                  "{t.quote}"
                </p>
              </div>

              <div>
                <p className="text-primary font-bold text-sm uppercase tracking-wider">{t.name}</p>
                <p className="text-gray-500 text-sm mt-1">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
