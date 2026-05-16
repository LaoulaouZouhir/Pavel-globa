import { motion, type Variants } from 'framer-motion';
import { ArrowRight, Check, Activity, Target, Flame } from 'lucide-react';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';
export function Features() {
  const headerSegments = [
    { text: "Elite training protocols for the driven.", className: "text-primary block w-full text-center" },
    { text: "Built for strength. Powered by discipline.", className: "text-gray-500 block w-full text-center mt-2" }
  ];
  const cardVariants: Variants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      }
    })
  };
  return (
    <section className="min-h-screen bg-black relative py-24 md:py-32 px-4 md:px-6">
      <div className="absolute inset-0 bg-noise opacity-[0.15] pointer-events-none" />
      <div className="relative z-10 max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="mb-16 md:mb-24 flex flex-col items-center">
          <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-normal w-full max-w-4xl">
            <WordsPullUpMultiStyle segments={headerSegments} containerClassName="flex-col items-center justify-center" />
          </div>
        </div>
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-2 md:gap-1 lg:h-[480px]">
          {/* Card 1: Video */}
          <motion.div
            custom={0}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={cardVariants}
            className="relative rounded-3xl overflow-hidden bg-[#101010] h-[400px] lg:h-full flex flex-col justify-end p-6 md:p-8"
          >
            <img
              className="absolute inset-0 w-full h-full object-cover"
              src="https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Feature Background"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
            <p className="relative z-10 text-[#E1E0CC] font-bold text-lg">Your proving ground.</p>
          </motion.div>
          {/* Card 2: Custom Programming */}
          <FeatureCard
            index={1}
            title="Custom Programming."
            number="01"
            icon={<Target className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />}
            items={[
              "Periodized training cycles",
              "Hypertrophy & strength blocks",
              "Personalized macronutrient splits",
              "Mobility & active recovery"
            ]}
          />
          {/* Card 3: Form Analysis */}
          <FeatureCard
            index={2}
            title="Form Analysis."
            number="02"
            icon={<Activity className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />}
            items={[
              "Biomechanical breakdown",
              "Injury prevention strategies",
              "Real-time pacing feedback"
            ]}
          />
          {/* Card 4: Accountability */}
          <FeatureCard
            index={3}
            title="Accountability."
            number="03"
            icon={<Flame className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />}
            items={[
              "Weekly coach check-ins",
              "Milestone & PR tracking",
              "Direct messaging support"
            ]}
          />
        </div>
      </div>
    </section>
  );
}
function FeatureCard({
  index,
  title,
  number,
  icon,
  items
}: {
  index: number;
  title: string;
  number: string;
  icon: React.ReactNode;
  items: string[];
}) {
  const cardVariants: Variants = {
    hidden: { scale: 0.95, opacity: 0 },
    visible: (i: number) => ({
      scale: 1,
      opacity: 1,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
      }
    })
  };
  return (
    <motion.div
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={cardVariants}
      className="bg-[#212121] rounded-3xl p-6 md:p-8 flex flex-col h-[400px] lg:h-full"
    >
      <div className="flex justify-between items-start mb-12">
        <div className="bg-[#101010] p-2 rounded-xl">
          {icon}
        </div>
        <span className="text-gray-500 text-sm font-bold">{number}</span>
      </div>
      <h3 className="text-[#E1E0CC] font-bold text-lg mb-6">{title}</h3>
      <ul className="space-y-4 flex-grow">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" strokeWidth={3} />
            <span className="text-gray-400 text-sm leading-tight font-medium">{item}</span>
          </li>
        ))}
      </ul>
      <button className="flex items-center gap-2 text-primary hover:text-white transition-colors duration-300 mt-auto pt-6 group w-fit">
        <span className="text-sm font-bold uppercase tracking-wider">Learn more</span>
        <ArrowRight className="w-4 h-4 -rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
      </button>
    </motion.div>
  );
}
