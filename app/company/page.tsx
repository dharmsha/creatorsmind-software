'use client';

import { useState, useRef, useEffect } from 'react';

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  service: string;
}

interface FormError {
  field: keyof FormData;
  message: string;
}

export default function CompanyPage() {
  const [mouseTrails, setMouseTrails] = useState<Array<{
    id: number;
    x: number;
    y: number;
    color: string;
    size: number;
  }>>([]);
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: '',
    service: 'general',
  });
  const [errors, setErrors] = useState<FormError[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  
  const trailId = useRef(0);

  // Color palette for mouse trails
  const colors = [
    '#FF6B6B', // Red
    '#4ECDC4', // Teal
    '#FFD166', // Yellow
    '#06D6A0', // Green
    '#118AB2', // Blue
    '#9D4EDD', // Purple
    '#FF9E6D', // Orange
  ];

  // Mouse trail effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const newTrail = {
        id: trailId.current++,
        x: e.clientX,
        y: e.clientY,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 20 + 10,
      };

      setMouseTrails(prev => [...prev.slice(-20), newTrail]);

      // Remove trail after animation
      setTimeout(() => {
        setMouseTrails(prev => prev.filter(t => t.id !== newTrail.id));
      }, 1000);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    
    // Clear error for this field if exists
    setErrors(prev => prev.filter(error => error.field !== name));
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: FormError[] = [];
    
    if (!formData.name.trim()) {
      newErrors.push({ field: 'name', message: 'Name is required' });
    }
    
    if (!formData.email.trim()) {
      newErrors.push({ field: 'email', message: 'Email is required' });
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.push({ field: 'email', message: 'Invalid email format' });
    }
    
    if (formData.phone && !/^[\d\s\-\+\(\)]{10,}$/.test(formData.phone)) {
      newErrors.push({ field: 'phone', message: 'Invalid phone number' });
    }
    
    if (!formData.company.trim()) {
      newErrors.push({ field: 'company', message: 'Company name is required' });
    }
    
    if (!formData.message.trim()) {
      newErrors.push({ field: 'message', message: 'Message is required' });
    }
    
    setErrors(newErrors);
    return newErrors.length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    setSubmitMessage('');
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        message: '',
        service: 'general',
      });
      
      setSubmitMessage('Form submitted successfully! We will contact you soon.');
      
    } catch (error) {
      setSubmitMessage('Error submitting form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Service options
  const serviceOptions = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'web', label: 'Web Development' },
    { value: 'mobile', label: 'Mobile Development' },
    { value: 'consulting', label: 'Consulting' },
    { value: 'partnership', label: 'Partnership' },
    { value: 'other', label: 'Other' },
  ];

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      {/* Mouse trails */}
      {mouseTrails.map(trail => (
        <div
          key={trail.id}
          className="fixed rounded-full pointer-events-none transition-all duration-500 ease-out"
          style={{
            left: trail.x - trail.size / 2,
            top: trail.y - trail.size / 2,
            width: trail.size,
            height: trail.size,
            backgroundColor: trail.color,
            opacity: 0.5,
            transform: `scale(${trail.size / 30})`,
            filter: 'blur(8px)',
            zIndex: 10,
          }}
        />
      ))}

      {/* Fixed Background Gradients - No random values */}
      <div className="absolute inset-0 overflow-hidden opacity-30">
        <div className="absolute top-10 left-10 w-64 h-64 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
        <div className="absolute bottom-40 right-40 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl"></div>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 py-16 relative z-20">
        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500">
            CreatorsMind Software
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Transforming ideas into exceptional digital experiences. We craft innovative 
            solutions that drive business growth and create lasting impact.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left Column - Company Info */}
          <div>
            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-cyan-400">About Us</h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  We are a passionate team of developers, designers, and innovators 
                  dedicated to creating cutting-edge software solutions. Our mission 
                  is to empower businesses with technology that makes a difference.
                </p>
                <p>
                  With years of experience in the industry, we have helped startups 
                  and enterprises alike achieve their digital transformation goals.
                </p>
              </div>
            </div>

            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-purple-400">Our Services</h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { title: 'Web Development', desc: 'Modern web applications' },
                  { title: 'Mobile Apps', desc: 'iOS & Android solutions' },
                  { title: 'Cloud Solutions', desc: 'Scalable infrastructure' },
                  { title: 'AI/ML', desc: 'Intelligent systems' },
                  { title: 'UI/UX Design', desc: 'User-centered design' },
                  { title: 'Consulting', desc: 'Tech strategy & planning' },
                ].map((service, index) => (
                  <div
                    key={index}
                    className="bg-gray-900/50 backdrop-blur-sm rounded-lg p-4 border border-gray-800 hover:border-cyan-500/50 transition-all duration-300 hover:scale-[1.02] group"
                  >
                    <div className="w-10 h-10 rounded-lg mb-3 flex items-center justify-center bg-gradient-to-br from-cyan-500/20 to-purple-500/20 group-hover:from-cyan-500/30 group-hover:to-purple-500/30 transition-all">
                      <div className="w-4 h-4 rounded-full" style={{backgroundColor: colors[index % colors.length]}}></div>
                    </div>
                    <h3 className="font-semibold mb-1 text-lg">{service.title}</h3>
                    <p className="text-sm text-gray-400">{service.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-6 text-pink-400">Contact Info</h2>
              <div className="space-y-6">
                <div className="flex items-center space-x-4 p-4 bg-gray-900/30 backdrop-blur-sm rounded-lg border border-gray-800">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                    <div className="w-6 h-6 bg-white rounded-sm"></div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Email</p>
                    <p className="text-lg">contact@creatorsmind.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-gray-900/30 backdrop-blur-sm rounded-lg border border-gray-800">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <div className="w-6 h-6 bg-white rounded-full"></div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Phone</p>
                    <p className="text-lg">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 p-4 bg-gray-900/30 backdrop-blur-sm rounded-lg border border-gray-800">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-pink-500 to-orange-500 flex items-center justify-center">
                    <div className="w-6 h-6 bg-white rotate-45"></div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Location</p>
                    <p className="text-lg">San Francisco, CA</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="bg-gray-900/40 backdrop-blur-lg rounded-2xl p-8 border border-gray-700/50 shadow-2xl">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">Get In Touch</h2>
              <p className="text-gray-400">
                Ready to start your next project? Contact us today!
              </p>
              <div className="mt-4 h-1 w-20 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full"></div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative">
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg bg-gray-800/70 border ${
                      errors.find(e => e.field === 'name') 
                        ? 'border-red-500' 
                        : 'border-gray-700'
                    } focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all`}
                    placeholder="Dharm kumar"
                  />
                  {errors.find(e => e.field === 'name') && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.find(e => e.field === 'name')?.message}
                    </p>
                  )}
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg bg-gray-800/70 border ${
                      errors.find(e => e.field === 'email') 
                        ? 'border-red-500' 
                        : 'border-gray-700'
                    } focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/30 transition-all`}
                    placeholder="dharm200@gmail.com"
                  />
                  {errors.find(e => e.field === 'email') && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.find(e => e.field === 'email')?.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="relative">
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg bg-gray-800/70 border ${
                      errors.find(e => e.field === 'phone') 
                        ? 'border-red-500' 
                        : 'border-gray-700'
                    } focus:border-pink-500 focus:outline-none focus:ring-2 focus:ring-pink-500/30 transition-all`}
                    placeholder="9334461085"
                  />
                  {errors.find(e => e.field === 'phone') && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.find(e => e.field === 'phone')?.message}
                    </p>
                  )}
                </div>

                <div className="relative">
                  <label className="block text-sm font-medium mb-2 text-gray-300">
                    Company Name *
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 rounded-lg bg-gray-800/70 border ${
                      errors.find(e => e.field === 'company') 
                        ? 'border-red-500' 
                        : 'border-gray-700'
                    } focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500/30 transition-all`}
                    placeholder="Acme Inc."
                  />
                  {errors.find(e => e.field === 'company') && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.find(e => e.field === 'company')?.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Service Interested In
                </label>
                <div className="relative">
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg bg-gray-800/70 border border-gray-700 focus:border-cyan-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 transition-all appearance-none"
                  >
                    {serviceOptions.map(option => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                    <div className="w-4 h-4 border-b-2 border-r-2 border-gray-400 rotate-45"></div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium mb-2 text-gray-300">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className={`w-full px-4 py-3 rounded-lg bg-gray-800/70 border ${
                    errors.find(e => e.field === 'message') 
                      ? 'border-red-500' 
                      : 'border-gray-700'
                  } focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-500/30 transition-all`}
                  placeholder="Tell us about your project..."
                />
                {errors.find(e => e.field === 'message') && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.find(e => e.field === 'message')?.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 rounded-lg font-semibold text-lg bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 hover:from-cyan-600 hover:via-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg hover:shadow-xl relative overflow-hidden group"
              >
                <span className="relative z-10 flex items-center justify-center">
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 mr-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Processing...
                    </>
                  ) : (
                    'Send Message'
                  )}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>

              {submitMessage && (
                <div className={`p-4 rounded-lg backdrop-blur-sm border ${
                  submitMessage.includes('Error') 
                    ? 'bg-red-500/10 border-red-500/30' 
                    : 'bg-green-500/10 border-green-500/30'
                }`}>
                  <p className={submitMessage.includes('Error') ? 'text-red-400' : 'text-green-400'}>
                    {submitMessage}
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="bg-gray-900/30 backdrop-blur-sm rounded-xl p-6 border border-gray-800">
            <div className="text-4xl font-bold text-cyan-400 mb-2">50+</div>
            <div className="text-gray-400">Projects Completed</div>
          </div>
          <div className="bg-gray-900/30 backdrop-blur-sm rounded-xl p-6 border border-gray-800">
            <div className="text-4xl font-bold text-purple-400 mb-2">30+</div>
            <div className="text-gray-400">Happy Clients</div>
          </div>
          <div className="bg-gray-900/30 backdrop-blur-sm rounded-xl p-6 border border-gray-800">
            <div className="text-4xl font-bold text-pink-400 mb-2">5+</div>
            <div className="text-gray-400">Years Experience</div>
          </div>
          <div className="bg-gray-900/30 backdrop-blur-sm rounded-xl p-6 border border-gray-800">
            <div className="text-4xl font-bold text-green-400 mb-2">24/7</div>
            <div className="text-gray-400">Support Available</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-gray-800/50 text-center text-gray-500">
        <div className="container mx-auto px-4">
          <p>© {new Date().getFullYear()} CreatorsMind Software. All rights reserved.</p>
          <p className="mt-2 text-sm">Building the future, one line of code at a time.</p>
        </div>
      </footer>

      {/* Custom scrollbar */}
      <style jsx global>{`
        ::-webkit-scrollbar {
          width: 10px;
        }
        
        ::-webkit-scrollbar-track {
          background: #111;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #06b6d4, #8b5cf6, #ec4899);
          border-radius: 5px;
        }
      `}</style>
    </div>
  );
}