"use client";

import { motion } from 'framer-motion';

const Testimonials = () => {
  const floatingAvatars = [
    { emoji: '👨‍💼', position: 'top-[10%] left-[5%]', delay: 0 },
    { emoji: '👩‍💻', position: 'top-[20%] left-[20%]', delay: 0.5 },
    { emoji: '👨‍🎨', position: 'top-[15%] right-[15%]', delay: 1 },
    { emoji: '👩‍💼', position: 'top-[5%] right-[30%]', delay: 1.5 },
    { emoji: '👨‍🚀', position: 'bottom-[20%] left-[10%]', delay: 2 },
    { emoji: '🕵️', position: 'bottom-[10%] right-[5%]', delay: 0.8 },
    { emoji: '👨‍🔬', position: 'bottom-[15%] right-[25%]', delay: 1.2 },
  ];

  const testimonials = [
    { name: "Gandharv Vats", content: "Creators Mind Software transformed our outdated website into a modern platform." },
    { name: "Mohnish Vats", content: "Exceptional work with Firebase integration. Increased our engagement by 300%." },
    { name: "Krishanu Singh", content: "A game-changer for our health-tech platform. Delivered beyond expectations." }
  ];

  return (
    <section className="relative min-h-[80vh] py-24 bg-gradient-to-b from-[#f1f5f9] via-[#e2e8f0] to-[#f1f5f9] overflow-hidden flex items-center">
      
      {/* Floating Emojis Grid (Aapki Image jaisa effect) */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingAvatars.map((item, idx) => (
          <motion.div
            key={idx}
            className={`absolute ${item.position} w-16 h-16 md:w-20 md:h-20 bg-white rounded-2xl shadow-xl flex items-center justify-center text-3xl md:text-4xl border border-white/50`}
            animate={{
              y: [0, -20, 0], // Har 3 sec pe up-down
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: item.delay
            }}
          >
            {item.emoji}
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <span className="px-4 py-1 bg-white/80 backdrop-blur-sm rounded-full text-blue-600 text-xs font-bold uppercase tracking-widest shadow-sm">
            Testimonials
          </span>
          
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 mt-8 mb-4 tracking-tighter">
            Trusted by <span className="text-blue-600">leaders</span>
          </h2>
          <p className="text-4xl md:text-6xl font-light text-slate-500 mb-12 italic">
            from various industries
          </p>

          <p className="text-gray-600 text-lg max-w-xl mx-auto mb-16">
            Learn why professionals trust our solutions to complete their customer journeys.
          </p>

          {/* Featured Testimonial Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.05 }}
                className="bg-white/40 backdrop-blur-md border border-white/60 p-8 rounded-[2rem] shadow-lg text-left group transition-all"
              >
                <p className="text-slate-700 font-medium mb-6">{t.content}</p>
                <h4 className="font-bold text-slate-900">— {t.name}</h4>
              </motion.div>
            ))}
          </div>

          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="mt-16 bg-black text-white px-10 py-4 rounded-full font-bold shadow-2xl hover:bg-blue-600 transition-colors"
          >
            Read Success Stories →
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;