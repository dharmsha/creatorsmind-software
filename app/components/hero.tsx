"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';

interface Particle {
  left: number;
  top: number;
  duration: number;
  delay: number;
}

const Hero = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Math.random() ko useEffect mein rakha taaki render "pure" rahe
    // Aur requestAnimationFrame use kiya taaki "cascading render" warning na aaye
    const timer = requestAnimationFrame(() => {
      const newParticles = Array.from({ length: 20 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: 3 + Math.random() * 4,
        delay: Math.random() * 2,
      }));
      setParticles(newParticles);
    });

    return () => cancelAnimationFrame(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Email submitted:', email);
    setEmail('');
    setIsSubmitting(false);
  };

  return (
    <section className="relative min-h-screen bg-black overflow-hidden font-sans">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        {/* Animated grid lines */}
        <div className="absolute inset-0 opacity-20">
          <div 
            className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:4rem_4rem]"
            style={{ animation: 'gridMove 20s linear infinite' }}
          />
        </div>
        
        {/* Floating particles */}
        <div className="absolute inset-0">
          {particles.map((particle, i) => (
            <div
              key={i}
              className="absolute w-[1px] h-[1px] bg-white rounded-full opacity-30"
              style={{
                left: `${particle.left}%`,
                top: `${particle.top}%`,
                animation: `float ${particle.duration}s ease-in-out infinite`,
                animationDelay: `${particle.delay}s`,
                boxShadow: '0 0 20px 2px rgba(59, 130, 246, 0.5)'
              }}
            />
          ))}
        </div>

        {/* Animated gradient orbs */}
        <div 
          className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"
          style={{ animation: 'pulse 8s ease-in-out infinite' }}
        />
        <div 
          className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"
          style={{ animation: 'pulse 8s ease-in-out infinite reverse' }}
        />
      </div>

      <style jsx>{`
        @keyframes gridMove { 0% { transform: translate(0, 0); } 100% { transform: translate(4rem, 4rem); } }
        @keyframes float { 0%, 100% { transform: translateY(0) translateX(0); } 50% { transform: translateY(-20px) translateX(10px); } }
        @keyframes pulse { 0%, 100% { opacity: 0.3; transform: scale(1); } 50% { opacity: 0.5; transform: scale(1.1); } }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes glow { 0%, 100% { box-shadow: 0 0 20px rgba(59, 130, 246, 0.3); } 50% { box-shadow: 0 0 40px rgba(59, 130, 246, 0.5); } }
      `}</style>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-24 pb-20 lg:pt-32 lg:pb-28">
        <div className="grid lg:grid-cols-2 gap-16 items-start" style={{ animation: 'fadeIn 1s ease-out' }}>
          
          {/* Left Content */}
          <div className="space-y-8">
            <div style={{ animation: 'slideUp 0.8s ease-out' }}>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight">
                We Build Tech Infrastructure for the{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 relative inline-block" style={{ animation: 'glow 2s ease-in-out infinite' }}>
                  Future of Business
                </span>
              </h1>
            </div>
            
            <div style={{ animation: 'slideUp 0.8s ease-out 0.2s both' }}>
              <p className="text-xl text-gray-300 max-w-2xl leading-relaxed">
                From custom web applications to advanced mobile solutions, we develop the tools that help businesses adapt and grow.
              </p>
            </div>
            
            <div className="pt-8" style={{ animation: 'slideUp 0.8s ease-out 0.4s both' }}>
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-white mb-2">Stay in the loop</h3>
              </div>
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="john@gmail.com"
                  className="flex-grow px-4 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-300 text-lg text-white placeholder-gray-400 hover:bg-white/10"
                  required
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="relative px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 overflow-hidden group disabled:opacity-50"
                >
                  <span className="relative z-10">{isSubmitting ? 'Subscribing...' : 'Subscribe'}</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              </form>
            </div>
            
            <div className="pt-8">
              <div className="space-y-6">
                {[
                  { title: 'Scalable apps', desc: 'Solutions that grow with your business.' },
                  { title: 'Future-ready tech', desc: 'Built for today, ready for tomorrow.' },
                  { title: 'Custom solutions', desc: 'Tailored web apps, dashboards, and more.' },
                  { title: 'AI-powered solutions', desc: 'Integrate AI to supercharge your business.' }
                ].map((feature, index) => (
                  <div key={index} className="group" style={{ animation: `slideUp 0.6s ease-out ${0.6 + index * 0.1}s both` }}>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full group-hover:scale-150 transition-transform duration-300" />
                      <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">{feature.title}</h3>
                    </div>
                    <p className="text-gray-400 ml-5 mt-1">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          {/* Right Content */}
          <div className="space-y-12">
            <div className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-white/20 transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/10" style={{ animation: 'slideUp 0.8s ease-out 0.4s both' }}>
              <h2 className="text-2xl font-bold text-white mb-2">Analytics</h2>
              <p className="text-gray-300 mb-6">Designed to help you make informed business decisions.</p>
              <div className="space-y-4">
                {['Any integration you can imagine.', 'Full stack SaaS solutions.', 'Not your average bar chart '].map((item, index) => (
                  <div key={index} className="flex items-start group" style={{ animation: `slideUp 0.5s ease-out ${0.8 + index * 0.1}s both` }}>
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full mt-2 mr-3" />
                    <p className="text-gray-200 group-hover:text-white transition-colors duration-300">{item}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6" style={{ animation: 'slideUp 0.8s ease-out 0.6s both' }}>
              <div className="flex items-center justify-between">
                <h3 className="text-2xl font-bold text-white">Learn what we do</h3>
                <div className="flex items-center space-x-2 group cursor-pointer">
                  <div className="relative w-12 h-12 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <div className="w-0 h-0 border-l-[10px] border-t-[6px] border-b-[6px] border-l-white border-t-transparent border-b-transparent ml-1" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400">Watch Demo</div>
                    <div className="font-bold text-white">2:37</div>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {['Web Apps', 'Mobile Apps', 'SaaS', 'Cloud', 'AI/ML'].map((tech, index) => (
                  <span key={index} className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-gray-200 hover:bg-white/10 transition-all cursor-pointer">
                    {tech}
                  </span>
                ))}
              </div>
              <Link href="/contact" className="relative inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold rounded-lg group transition-all">
                <span className="relative z-10 flex items-center">Start Your Project <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span></span>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;