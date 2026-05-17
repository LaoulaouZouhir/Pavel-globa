import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Award, Dumbbell } from 'lucide-react';
import { WordsPullUp } from './WordsPullUp';

export function Contact() {
  const contactInfo = [
    {
      icon: <Award className="w-6 h-6 text-primary" />,
      title: "Certification",
      value: "Level 1 NC"
    },
    {
      icon: <Dumbbell className="w-6 h-6 text-primary" />,
      title: "Specialties",
      value: "Mass gain, Fat Loss, Preparing to competition"
    },
    {
      icon: <MapPin className="w-6 h-6 text-primary" />,
      title: "Location",
      value: "Discovery Gardens, Dubai, 00000, United Arab Emirates"
    },
    {
      icon: <Phone className="w-6 h-6 text-primary" />,
      title: "Phone",
      value: "971551067297"
    },
    {
      icon: <Mail className="w-6 h-6 text-primary" />,
      title: "Email",
      value: "pasha_taurus@icloud.com"
    }
  ];

  return (
    <section className="bg-black py-24 md:py-32 px-4 md:px-6 border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-noise opacity-[0.15] pointer-events-none z-0" />

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <WordsPullUp
            text="Get in Touch"
            className="text-4xl md:text-6xl font-medium text-[#E1E0CC] mb-4"
          />
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
            Ready to unlock your ultimate physical potential? Reach out to start your transformation journey.
          </p>
        </div>

        <div className="bg-[#101010] rounded-3xl p-8 md:p-12 border border-white/5 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className={`flex items-start gap-4 ${index === 2 ? 'md:col-span-2' : ''}`}
              >
                <div className="bg-[#212121] p-3 rounded-2xl shrink-0">
                  {info.icon}
                </div>
                <div>
                  <h4 className="text-gray-500 text-sm font-bold uppercase tracking-wider mb-1">
                    {info.title}
                  </h4>
                  <p className="text-[#E1E0CC] font-medium leading-relaxed">
                    {info.value}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
