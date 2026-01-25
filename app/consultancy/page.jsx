'use client';

import { submitConsultancyForm } from "@/app/actions/consultancy";
import { useState, useEffect } from 'react';

export default function ConsultancyPage() {
  const [isHovering, setIsHovering] = useState(false);
  
  // Fixed particles positions (no Math.random)
  const particles = [
    { left: 10, top: 20, delay: 0, opacity: 0.3 },
    { left: 25, top: 40, delay: 0.5, opacity: 0.2 },
    { left: 40, top: 15, delay: 1, opacity: 0.4 },
    { left: 60, top: 30, delay: 1.5, opacity: 0.25 },
    { left: 75, top: 25, delay: 2, opacity: 0.35 },
    { left: 90, top: 35, delay: 2.5, opacity: 0.3 },
    { left: 15, top: 60, delay: 3, opacity: 0.2 },
    { left: 30, top: 70, delay: 3.5, opacity: 0.4 },
    { left: 50, top: 65, delay: 4, opacity: 0.25 },
    { left: 70, top: 55, delay: 4.5, opacity: 0.35 },
    { left: 85, top: 75, delay: 0.2, opacity: 0.3 },
    { left: 20, top: 85, delay: 0.7, opacity: 0.2 },
    { left: 45, top: 90, delay: 1.2, opacity: 0.4 },
    { left: 65, top: 80, delay: 1.7, opacity: 0.25 },
    { left: 80, top: 95, delay: 2.2, opacity: 0.35 },
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden font-sans">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black"></div>
      
      {/* Fixed Particles (no Math.random) */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animationDelay: `${particle.delay}s`,
              opacity: particle.opacity,
            }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className="relative z-20 py-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-pulse"></div>
            <span className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              TECHFORGE
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            {['Services', 'Work', 'Insights', 'Careers'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-gray-400 hover:text-white text-sm font-medium tracking-wider uppercase transition-colors duration-300 relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
            <button className="px-6 py-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-sm font-semibold tracking-wider transition-all duration-300 transform hover:scale-105">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <div className="inline-flex items-center space-x-3 mb-8">
              <div className="w-16 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500"></div>
              <span className="text-blue-400 text-sm font-bold tracking-widest uppercase">
                Digital Transformation
              </span>
              <div className="w-16 h-0.5 bg-gradient-to-r from-purple-500 to-blue-500"></div>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-white to-purple-400">
                Future-Ready
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-white to-blue-400">
                Solutions
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-2xl leading-relaxed mb-12">
              We engineer digital experiences that transform businesses. From concept to scale, we build the future with cutting-edge technology.
            </p>
            
            <div className="flex items-center space-x-6">
              <button className="group relative px-8 py-4 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold text-lg transition-all duration-300 transform hover:scale-105 overflow-hidden">
                <span className="relative z-10">Start Project</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              <button className="px-8 py-4 rounded-full border border-gray-700 hover:border-blue-500 text-gray-400 hover:text-white font-semibold text-lg transition-all duration-300">
                View Case Studies →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <div className="relative z-10 py-12 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: '150+', label: 'Projects', color: 'from-blue-500 to-cyan-500' },
            { value: '98%', label: 'Client Satisfaction', color: 'from-purple-500 to-pink-500' },
            { value: '24/7', label: 'Support', color: 'from-cyan-500 to-blue-500' },
            { value: '50+', label: 'Team Experts', color: 'from-pink-500 to-purple-500' },
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className={`text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm font-medium tracking-wider uppercase">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Content & Form */}
      <section className="relative z-10 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Column - Services */}
            <div>
              <div className="mb-16">
                <h2 className="text-4xl font-bold mb-8">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    Our Expertise
                  </span>
                </h2>
                
                <div className="space-y-6">
                  {[
                    {
                      title: 'AI & Machine Learning',
                      description: 'Intelligent solutions that learn and adapt',
                      icon: '🤖',
                      gradient: 'from-blue-500 to-cyan-500'
                    },
                    {
                      title: 'Cloud Architecture',
                      description: 'Scalable, secure, and efficient cloud solutions',
                      icon: '☁️',
                      gradient: 'from-purple-500 to-pink-500'
                    },
                    {
                      title: 'Digital Transformation',
                      description: 'Modernize your business for the digital age',
                      icon: '🚀',
                      gradient: 'from-cyan-500 to-blue-500'
                    },
                    {
                      title: 'Blockchain Solutions',
                      description: 'Secure and transparent decentralized systems',
                      icon: '⛓️',
                      gradient: 'from-pink-500 to-purple-500'
                    }
                  ].map((service, index) => (
                    <div
                      key={index}
                      className="group p-6 rounded-2xl bg-gray-900/30 backdrop-blur-sm border border-gray-800 hover:border-gray-700 transition-all duration-300 cursor-pointer"
                      onMouseEnter={() => setIsHovering(true)}
                      onMouseLeave={() => setIsHovering(false)}
                    >
                      <div className="flex items-start space-x-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center text-xl`}>
                          {service.icon}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-2 text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all duration-300">
                            {service.title}
                          </h3>
                          <p className="text-gray-400 text-sm leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Testimonial */}
              <div className="p-8 rounded-3xl bg-gradient-to-br from-gray-900 to-black border border-gray-800">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500"></div>
                  <div className="ml-4">
                    <div className="font-bold">Rahul Gupta</div>
                    <div className="text-sm text-gray-400">CEO,Chingari</div>
                  </div>
                </div>
                <p className="text-gray-300 italic">
                  Their expertise transformed our digital infrastructure. The team delivered beyond expectations with cutting-edge solutions.
                </p>
              </div>
            </div>

            {/* Right Column - Form */}
            <div className="sticky top-8">
              <div className="p-10 rounded-3xl bg-gradient-to-br from-gray-900/50 to-black/50 backdrop-blur-xl border border-gray-800/50 shadow-2xl">
                <div className="mb-10 text-center">
                  <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 mb-6">
                    <div className="text-2xl">📧</div>
                  </div>
                  <h3 className="text-3xl font-bold mb-3">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                      Start Your Journey
                    </span>
                  </h3>
                  <p className="text-gray-400">
                    Lets build something extraordinary together
                  </p>
                </div>

                <form action={submitConsultancyForm} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Full Name</label>
                    <input
                      name="fullName"
                      placeholder="Enter your name"
                      className="w-full px-5 py-4 rounded-xl bg-gray-900/70 border border-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all text-white placeholder-gray-500 outline-none"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Work Email</label>
                    <input
                      name="email"
                      type="email"
                      placeholder="your@company.com"
                      className="w-full px-5 py-4 rounded-xl bg-gray-900/70 border border-gray-800 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all text-white placeholder-gray-500 outline-none"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Company</label>
                    <input
                      name="company"
                      placeholder="Your company name"
                      className="w-full px-5 py-4 rounded-xl bg-gray-900/70 border border-gray-800 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/30 transition-all text-white placeholder-gray-500 outline-none"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Service Needed</label>
                    <select
                      name="service"
                      className="w-full px-5 py-4 rounded-xl bg-gray-900/70 border border-gray-800 focus:border-pink-500 focus:ring-2 focus:ring-pink-500/30 transition-all text-white outline-none appearance-none"
                    >
                      <option className="bg-gray-900">Select a service</option>
                      <option className="bg-gray-900">AI & Machine Learning</option>
                      <option className="bg-gray-900">Cloud Solutions</option>
                      <option className="bg-gray-900">Web Development</option>
                      <option className="bg-gray-900">Mobile Apps</option>
                      <option className="bg-gray-900">Consulting</option>
                    </select>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-400">Project Details</label>
                    <textarea
                      name="message"
                      placeholder="Tell us about your project..."
                      rows={4}
                      className="w-full px-5 py-4 rounded-xl bg-gray-900/70 border border-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all text-white placeholder-gray-500 outline-none resize-none"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full group relative px-8 py-5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] overflow-hidden"
                  >
                    <span className="relative z-10">Submit Request</span>
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-400 to-pink-400 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                  </button>
                </form>
                
                <p className="text-center text-xs text-gray-500 mt-6">
                  We will contact you within 2 business hours
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-16 px-6 border-t border-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-8 md:mb-0">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
                <span className="text-2xl font-bold">TECHFORGE</span>
              </div>
              <p className="text-gray-500 text-sm max-w-md">
                Building the future with innovative digital solutions and cutting-edge technology.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-12">
              <div>
                <h4 className="font-bold mb-4 text-gray-300">Services</h4>
                <ul className="space-y-2">
                  {['Web Development', 'Mobile Apps', 'AI Solutions', 'Cloud Services'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4 text-gray-300">Company</h4>
                <ul className="space-y-2">
                  {['About', 'Careers', 'Blog', 'Contact'].map((item) => (
                    <li key={item}>
                      <a href="#" className="text-gray-500 hover:text-white text-sm transition-colors">
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-900 text-center">
            <p className="text-gray-600 text-sm">
              © {new Date().getFullYear()} TechForge. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Custom Scrollbar Styles */}
      <style jsx global>{`
        ::-webkit-scrollbar {
          width: 8px;
          height: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: #111;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
          border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #7c3aed);
        }
        
        body {
          background: #000;
          overflow-x: hidden;
        }
        
        * {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}