import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { WordsPullUp } from './WordsPullUp';
export function Hero() {
  const navItems = ["Method", "Coaches", "Training", "Programs", "Join Us"];
  return (
    <section className="h-screen p-4 md:p-6 w-full">
      <div className="relative w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden">
        {/* Background Video */}
        <img
          className="absolute inset-0 w-full h-full object-cover"
          // A fitness-themed video (using a high-quality free video of working out)
          src="https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&dpr=2" alt="Hero Background"
        />
        {/* Overlays */}
        <div className="absolute inset-0 noise-overlay opacity-[0.4] mix-blend-overlay pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/80 pointer-events-none" />
        {/* Navbar */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-10">
          <nav className="bg-black rounded-b-2xl md:rounded-b-3xl px-4 py-2 md:px-8 flex items-center gap-3 sm:gap-6 md:gap-12 lg:gap-14">
            {navItems.map((item) => (
              <a
                key={item}
                href="#"
                className="text-[10px] sm:text-xs md:text-sm whitespace-nowrap transition-colors duration-300"
                style={{ color: 'rgba(225, 224, 204, 0.8)' }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#E1E0CC'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(225, 224, 204, 0.8)'}
              >
                {item}
              </a>
            ))}
          </nav>
        </div>
        {/* Bottom Content */}
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16 z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            {/* Left: Giant Heading */}
            <div className="md:col-span-8">
              <WordsPullUp
                text="Primal"
                showAsterisk
                className="text-[26vw] sm:text-[24vw] md:text-[22vw] lg:text-[20vw] xl:text-[19vw] 2xl:text-[20vw] font-medium leading-[0.85] tracking-[-0.07em] text-[#E1E0CC]"
              />
            </div>
            {/* Right: Description & CTA */}
            <div className="md:col-span-4 flex flex-col items-start gap-6 pb-2 md:pb-6">
              <motion.p
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-primary/80 text-xs sm:text-sm md:text-base leading-[1.3] font-medium drop-shadow-md"
              >
                Primal is an elite network of performance coaches and athletes. Bound by discipline and driven by results, we strip away the noise to unlock your ultimate physical potential.
              </motion.p>
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group flex items-center bg-primary rounded-full pl-6 pr-2 py-2 gap-4 hover:gap-3 transition-all duration-300 shadow-xl"
              >
                <span className="text-black font-bold text-sm sm:text-base">Start training</span>
                <div className="bg-black rounded-full w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <ArrowRight className="text-[#DEDBC8] w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              </motion.button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
