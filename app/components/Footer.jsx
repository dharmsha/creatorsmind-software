"use client";

import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Facebook, Twitter, Instagram, Linkedin, 
  Github, Mail, Phone, MapPin, ArrowRight, Heart
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const services = [
    { name: 'Web Development', href: '#' },
    { name: 'Mobile Apps', href: '#' },
    { name: 'UI/UX Design', href: '#' },
    { name: 'Cloud Integration', href: '#' },
    

    
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', color: 'hover:bg-blue-600' },
    { icon: Twitter, href: '#', color: 'hover:bg-sky-400' },
    { icon: Instagram, href: '#', color: 'hover:bg-pink-600' },
    { icon: Linkedin, href: '#', color: 'hover:bg-blue-700' },
    { icon: Github, href: '#', color: 'hover:bg-gray-700' },
  ];

  return (
    <footer className="relative bg-black text-white pt-24 pb-12 overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Brand Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-1"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20">
                <span className="text-white font-black text-xl">CM</span>
              </div>
              <h2 className="text-2xl font-black tracking-tighter">
                CREATORS<span className="text-blue-500">MIND</span>
              </h2>
            </div>
            <p className="text-gray-400 leading-relaxed mb-8">
              We engineer digital excellence. Transforming complex ideas into 
              seamless software solutions that scale.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <Link 
                  key={i} 
                  href={social.href}
                  className={`w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 ${social.color} hover:-translate-y-1 hover:shadow-lg`}
                >
                  <social.icon size={18} className="text-gray-400 hover:text-white" />
                </Link>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="text-lg font-bold mb-8 uppercase tracking-widest text-blue-500">Services</h3>
            <ul className="space-y-4">
              {services.map((s) => (
                <li key={s.name}>
                  <Link href={s.href} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-0 h-[1px] bg-blue-500 group-hover:w-4 transition-all duration-300" />
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Details */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-lg font-bold mb-8 uppercase tracking-widest text-blue-500">Contact</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4 group">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Email Us</p>
                  <p className="text-gray-300">hello@creatorsmind.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4 group">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-blue-500 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-bold">Call Us</p>
                  <p className="text-gray-300">+91 9334461083</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Newsletter / CTA */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="p-8 rounded-[2rem] bg-gradient-to-br from-white/10 to-transparent border border-white/10 backdrop-blur-md"
          >
            <h3 className="text-xl font-bold mb-4">Lets Build Something</h3>
            <p className="text-sm text-gray-400 mb-6">Ready to start your next big project?</p>
            <Link href="/contact" className="flex items-center justify-between w-full px-6 py-4 bg-blue-600 hover:bg-blue-500 rounded-2xl font-bold transition-all group">
              Start Project
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-gray-500 text-sm">
            © {currentYear} <span className="text-white font-medium">CreatorsMind</span>. All Rights Reserved.
          </p>
          <div className="flex items-center gap-8 text-sm text-gray-500">
            <Link href="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms</Link>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-xs text-gray-400">System Online</span>
            </div>
          </div>
        </div>

        {/* Made With Love */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-600 text-[10px] uppercase tracking-[0.5em] flex items-center justify-center gap-2">
            Made with <Heart size={10} className="text-red-500 fill-red-500" /> by CreatorsMind Team
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;