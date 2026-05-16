import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { WordsPullUpMultiStyle } from './WordsPullUpMultiStyle';

export function Pricing() {
  const headerSegments = [
    { text: "Commit to", className: "text-gray-500 block w-full text-center" },
    { text: "Greatness.", className: "text-primary block w-full text-center mt-2" }
  ];

  const plans = [
    {
      name: "Academy",
      price: "$149",
      period: "/mo",
      description: "For athletes building the foundation of strength and conditioning.",
      features: [
        "3x Weekly Group Training",
        "Basic Movement Assessment",
        "Community Access",
        "Standard Programming"
      ],
      highlight: false
    },
    {
      name: "Pro",
      price: "$299",
      period: "/mo",
      description: "The gold standard for dedicated individuals demanding results.",
      features: [
        "Unlimited Group Training",
        "Bi-weekly Form Analysis",
        "Custom Nutrition Macros",
        "Advanced Programming",
        "Open Gym Access"
      ],
      highlight: true
    },
    {
      name: "Elite",
      price: "$599",
      period: "/mo",
      description: "1-on-1 private coaching for peak athletic performance.",
      features: [
        "3x Weekly Private Sessions",
        "Daily Nutrition Coaching",
        "Full Biomechanical Audit",
        "24/7 Coach Access",
        "Recovery Protocol"
      ],
      highlight: false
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-center">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className={`rounded-3xl p-8 lg:p-10 border ${
                plan.highlight
                  ? 'bg-primary border-primary text-black transform md:-translate-y-4 shadow-2xl shadow-primary/10'
                  : 'bg-[#101010] border-white/10 text-[#E1E0CC]'
              }`}
            >
              {plan.highlight && (
                <div className="text-xs font-bold uppercase tracking-widest bg-black text-primary px-3 py-1 rounded-full inline-block mb-6">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
              <p className={`text-sm mb-8 h-10 ${plan.highlight ? 'text-black/70' : 'text-gray-400'}`}>
                {plan.description}
              </p>

              <div className="mb-8 flex items-baseline gap-1">
                <span className="text-5xl font-bold">{plan.price}</span>
                <span className={`text-lg ${plan.highlight ? 'text-black/60' : 'text-gray-500'}`}>{plan.period}</span>
              </div>

              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 shrink-0 mt-0.5 ${plan.highlight ? 'text-black' : 'text-primary'}`} />
                    <span className="font-medium text-sm lg:text-base">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-4 rounded-full font-bold transition-all duration-300 ${
                  plan.highlight
                    ? 'bg-black text-primary hover:bg-black/80'
                    : 'bg-[#212121] text-[#E1E0CC] hover:bg-primary hover:text-black'
                }`}
              >
                Select Plan
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
