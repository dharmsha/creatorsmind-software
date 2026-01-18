"use client";

import { motion } from 'framer-motion';
import { 
  Globe, Cpu, Smartphone, ShieldCheck, 
  Cloud, Layout, BarChart3, Zap, MessageSquare 
} from 'lucide-react';
import ServiceCard from './ServiceCard';

const ServicesSection = () => {
  const services = [
    {
      title: 'Web App Development',
      description: 'Custom web apps using Next.js 15 and React for seamless, high-speed user experiences.',
      icon: <Globe className="w-8 h-8" />,
      features: ['SAAS Platforms', 'Admin Dashboards', 'PWA']
    },
    {
      title: 'Software Solutions',
      description: 'Tailored ERP and CRM systems built to automate your complex business workflows.',
      icon: <Cpu className="w-8 h-8" />,
      features: ['Custom ERP', 'Automated Workflows', 'Legacy Migration']
    },
    {
      title: 'Mobile App Excellence',
      description: 'High-performance cross-platform apps using React Native for iOS and Android.',
      icon: <Smartphone className="w-8 h-8" />,
      features: ['Native Performance', 'Offline First', 'Store Push']
    },
    {
      title: 'E-Commerce Engines',
      description: 'Scalable online stores with seamless payment gateways and powerful inventory tools.',
      icon: <Zap className="w-8 h-8" />,
      features: ['Shopify/Custom', 'Multi-vendor', 'Secure Checkout']
    },
    {
      title: 'UI/UX Design Studio',
      description: 'Visual storytelling through wireframes and high-fidelity prototypes that convert.',
      icon: <Layout className="w-8 h-8" />,
      features: ['Figma Prototyping', 'Design Systems', 'User Testing']
    },
    {
      title: 'Digital Marketing & SEO',
      description: 'Data-driven strategies to boost your online presence and rank on the first page.',
      icon: <BarChart3 className="w-8 h-8" />,
      features: ['Technical SEO', 'Ads Management', 'Content Strategy']
    }
  ];

  return (
    <section id="services" className="relative py-24 bg-[#f8fafc] overflow-hidden">
      {/* Subtle Background Pattern (Image jaisa feel dene ke liye) */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} 
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-blue-600 font-extrabold tracking-[0.2em] uppercase text-xs"
          >
            What We Do
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-black text-slate-900 mt-4 mb-6"
          >
            Our Professional <span className="text-blue-600">Services</span>
          </motion.h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-8" />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-slate-600 text-lg font-medium"
          >
            We offer a comprehensive range of software development services to help your business succeed in the digital age.
          </motion.p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;