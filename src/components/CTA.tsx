import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export function CTA() {
  return (
    <section className="bg-primary py-24 md:py-32 px-4 md:px-6 relative overflow-hidden">
      {/* Dynamic Background Elements */}
      <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-black/5 via-transparent to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-black/10 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center text-center">

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-black text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight mb-8 leading-[0.9]"
        >
          READY TO <br />
          <span className="font-serif italic text-black/80 font-normal">transform?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-black/70 text-lg sm:text-xl md:text-2xl font-medium max-w-2xl mb-12"
        >
          Stop waiting for the perfect moment. The standard is set. The time is now. Train with Pavel and rewrite your physical limits.
        </motion.p>

        <motion.button
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="group flex items-center bg-black rounded-full pl-8 pr-3 py-3 gap-6 hover:gap-4 transition-all duration-300 shadow-2xl shadow-black/20"
        >
          <span className="text-primary font-bold text-lg uppercase tracking-wider">Start Training</span>
          <div className="bg-primary rounded-full w-12 h-12 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <ArrowRight className="text-black w-6 h-6" />
          </div>
        </motion.button>

      </div>
    </section>
  );
}
