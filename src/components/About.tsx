import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';
import { ScrollRevealText } from './ScrollRevealText';

export function About() {
  const headingSegments = [
    { text: "We are Primal,", className: "font-normal" },
    { text: "elite performance coaches.", className: "font-serif italic text-primary" },
    { text: "We specialize in strength, conditioning, and athletic transformation.", className: "font-normal" }
  ];

  return (
    <section className="bg-black py-24 md:py-32 px-4 md:px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-[0.15] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">

        {/* Left Side: Text Content */}
        <div className="bg-[#101010] rounded-3xl p-8 md:p-12 lg:p-16 flex flex-col justify-center border border-white/5 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4 pointer-events-none" />

          <span className="text-primary text-[10px] sm:text-xs uppercase tracking-widest mb-8 md:mb-12 block font-bold">
            High Performance
          </span>

          <div className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl max-w-2xl leading-[1.05] sm:leading-[1] mb-10">
            <WordsPullUpMultiStyle segments={headingSegments} containerClassName="!justify-start text-left" />
          </div>

          <div className="max-w-xl">
            <ScrollRevealText
              text="Over the last decade, we have engineered training protocols for professional athletes, military personnel, and individuals ready to break their limits. Together, we build unshakeable discipline and physical mastery."
              className="text-[#DEDBC8] text-sm sm:text-base md:text-lg leading-relaxed justify-start font-medium"
            />
          </div>
        </div>

        {/* Right Side: Striking Image */}
        <div className="relative h-[500px] lg:h-[700px] rounded-3xl overflow-hidden group">
          <img
            src="https://images.pexels.com/photos/1552242/pexels-photo-1552242.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            alt="Elite athlete training"
            className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
          <div className="absolute bottom-8 left-8 right-8">
            <p className="text-primary/80 font-serif italic text-2xl md:text-3xl">"Discipline equals freedom."</p>
          </div>
        </div>

      </div>
    </section>
  );
}
