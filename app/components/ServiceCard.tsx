"use client";
import { motion } from 'framer-motion';

interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
}

const ServiceCard = ({ service, index }: { service: Service; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative p-8 bg-white rounded-[2rem] shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_60px_-10px_rgba(37,99,235,0.15)] border border-slate-100 transition-all duration-500 text-center"
    >
      {/* Animated Blue Border on Hover */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-blue-600 transition-all duration-500 group-hover:w-1/2 rounded-full" />

      {/* Icon Circle */}
      <div className="relative mb-8 mx-auto w-20 h-20 flex items-center justify-center rounded-full bg-slate-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500 shadow-inner">
        {service.icon}
        {/* Decorative Ring */}
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-blue-600/20 group-hover:border-white/40 animate-[spin_10s_linear_infinite]" />
      </div>

      <h3 className="text-2xl font-bold text-slate-800 mb-4 transition-colors">
        {service.title}
      </h3>
      
      <p className="text-slate-500 leading-relaxed mb-8 text-sm px-2">
        {service.description}
      </p>

      {/* Feature Pills */}
      <div className="flex flex-wrap justify-center gap-2 mt-auto">
        {service.features.map((feature, i) => (
          <span 
            key={i} 
            className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-500 rounded-lg group-hover:bg-blue-50 group-hover:text-blue-600 transition-all"
          >
            {feature}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

export default ServiceCard;