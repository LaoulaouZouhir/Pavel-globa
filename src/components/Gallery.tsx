import { motion } from 'framer-motion';

export function Gallery() {
  const images = [
    "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1431282/pexels-photo-1431282.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1954524/pexels-photo-1954524.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/2247179/pexels-photo-2247179.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/1552252/pexels-photo-1552252.jpeg?auto=compress&cs=tinysrgb&w=800",
    "https://images.pexels.com/photos/841131/pexels-photo-841131.jpeg?auto=compress&cs=tinysrgb&w=800",
  ];

  // Duplicate array for infinite scroll effect
  const marqueeImages = [...images, ...images];

  return (
    <section className="bg-black py-16 md:py-24 overflow-hidden">
      <div className="mb-12 px-4 md:px-6 text-center">
        <h2 className="text-primary text-3xl md:text-5xl font-medium tracking-tight">The Primal Standard.</h2>
      </div>

      <div className="relative w-full flex overflow-hidden">
        {/* Gradient fades for the edges */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        <motion.div
          className="flex gap-4 sm:gap-6 pr-4 sm:pr-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            ease: "linear",
            duration: 30,
            repeat: Infinity
          }}
        >
          {marqueeImages.map((src, index) => (
            <div
              key={index}
              className="relative w-[280px] h-[350px] sm:w-[350px] sm:h-[450px] md:w-[400px] md:h-[500px] shrink-0 rounded-2xl overflow-hidden group"
            >
              <img
                src={src}
                alt="Primal training lifestyle"
                className="w-full h-full object-cover object-center grayscale opacity-80 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
