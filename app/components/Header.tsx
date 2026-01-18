"use client";

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, ChevronDown, Rocket, Globe, Cpu, Megaphone } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Scroll effect for header
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Company', href: '/company' },
    { name: 'Website', href: '/website', dropdown: true, icon: <Globe className="w-4 h-4" /> },
    { name: 'Software', href: '/software', dropdown: true, icon: <Cpu className="w-4 h-4" /> },
    { name: 'Marketing', href: '/digital-marketing', dropdown: true, icon: <Megaphone className="w-4 h-4" /> },
    { name: 'Consultancy', href: '/consultancy' },
    { name: 'Training', href: '/training' },
    { name: 'Contact', href: '/contact' },
  ];

  const websiteServices = [
    { name: 'Dynamic Development', href: '/services/dynamic-website-development', desc: 'Database-driven solutions' },
    { name: 'E-Commerce Store', href: '/services/ecommerce-development', desc: 'Next-gen online shopping' },
    { name: 'Web Portals', href: '/services/web-portal-development', desc: 'Enterprise grade portals' },
  ];

  const softwareServices = [
    { name: 'Custom Software', href: '/services/custom-software-development', desc: 'Built for your needs' },
    { name: 'Mobile Apps', href: '/services/mobile-app-development', desc: 'iOS & Android excellence' },
    { name: 'ERP Solutions', href: '/services/erp-software', desc: 'Manage your business' },
  ];

  const marketingServices = [
    { name: 'SEO Optimization', href: '/services/seo-services', desc: 'Rank on #1 page' },
    { name: 'Social Media', href: '/services/social-media-marketing', desc: 'Build your brand' },
    { name: 'Graphic Design', href: '/services/graphic-design', desc: 'Visual storytelling' },
  ];

  const handleDropdownToggle = (name: string) => {
    setActiveDropdown(activeDropdown === name ? null : name);
  };

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-md shadow-lg py-2' : 'bg-white py-4'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center">
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-blue-800 rounded-xl flex items-center justify-center shadow-blue-200 shadow-lg group-hover:rotate-6 transition-transform">
              <span className="text-white font-bold text-xl">CM</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900 leading-none">
                Creators<span className="text-blue-600">Mind</span>
              </span>
              <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-widest mt-1">Technologies</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1" ref={dropdownRef}>
            {navItems.map((item) => (
              <div key={item.name} className="relative group">
                {item.dropdown ? (
                  <button
                    onMouseEnter={() => setActiveDropdown(item.name)}
                    className={`flex items-center space-x-1 px-4 py-2 text-sm font-semibold rounded-full transition-all ${
                      activeDropdown === item.name ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                    }`}
                  >
                    <span>{item.name}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="px-4 py-2 text-sm font-semibold text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-full transition-all"
                  >
                    {item.name}
                  </Link>
                )}

                {/* Mega Dropdown Desktop */}
                {item.dropdown && activeDropdown === item.name && (
                  <div 
                    onMouseLeave={() => setActiveDropdown(null)}
                    className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200"
                  >
                    <div className="p-3">
                      {(item.name === 'Website' ? websiteServices : 
                        item.name === 'Software' ? softwareServices : 
                        marketingServices).map((service) => (
                        <Link
                          key={service.name}
                          href={service.href}
                          className="flex items-start p-3 rounded-xl hover:bg-blue-50 transition-colors group/item"
                          onClick={() => setActiveDropdown(null)}
                        >
                          <div className="bg-white p-2 rounded-lg shadow-sm border border-gray-100 group-hover/item:text-blue-600 transition-colors">
                            {item.icon}
                          </div>
                          <div className="ml-3">
                            <h4 className="text-sm font-bold text-gray-900">{service.name}</h4>
                            <p className="text-xs text-gray-500 line-clamp-1">{service.desc}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            {/* CTA Button */}
            <Link 
              href="/contact" 
              className="ml-4 px-6 py-2.5 bg-blue-600 text-white text-sm font-bold rounded-full hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all active:scale-95"
            >
              Get Started
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-xl transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      <div className={`fixed inset-0 bg-black/50 lg:hidden transition-opacity duration-300 ${isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`} onClick={() => setIsMenuOpen(false)} />
      
      <div className={`fixed top-0 right-0 h-full w-[80%] max-w-sm bg-white z-[60] lg:hidden transition-transform duration-300 transform ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <span className="text-xl font-bold">Menu</span>
            <button onClick={() => setIsMenuOpen(false)} className="p-2 bg-gray-100 rounded-full"><X className="w-5 h-5" /></button>
          </div>

          <div className="flex-grow overflow-y-auto space-y-2">
            {navItems.map((item) => (
              <div key={item.name} className="border-b border-gray-50 last:border-0">
                {item.dropdown ? (
                  <>
                    <button 
                      onClick={() => handleDropdownToggle(item.name)}
                      className="flex justify-between items-center w-full py-3 text-gray-800 font-bold"
                    >
                      {item.name}
                      <ChevronDown className={`w-4 h-4 transition-transform ${activeDropdown === item.name ? 'rotate-180' : ''}`} />
                    </button>
                    <div className={`pl-4 space-y-3 overflow-hidden transition-all duration-300 ${activeDropdown === item.name ? 'max-h-60 pb-4' : 'max-h-0'}`}>
                      {(item.name === 'Website' ? websiteServices : item.name === 'Software' ? softwareServices : marketingServices).map(s => (
                        <Link key={s.name} href={s.href} className="block text-sm text-gray-500 font-medium" onClick={() => setIsMenuOpen(false)}>
                          {s.name}
                        </Link>
                      ))}
                    </div>
                  </>
                ) : (
                  <Link href={item.href} className="block py-3 text-gray-800 font-bold" onClick={() => setIsMenuOpen(false)}>
                    {item.name}
                  </Link>
                )}
              </div>
            ))}
          </div>

          <div className="mt-auto pt-6">
            <Link href="/contact" className="w-full flex items-center justify-center space-x-2 py-4 bg-blue-600 text-white rounded-2xl font-bold" onClick={() => setIsMenuOpen(false)}>
              <Rocket className="w-5 h-5" />
              <span>Start Your Project</span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;