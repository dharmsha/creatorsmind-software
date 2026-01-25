'use client';

import { useState, useEffect } from 'react';

export default function TrainingPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeForm, setActiveForm] = useState<string>('');

  const trainingApplications = [
    {
      id: 'web',
      title: 'Web Application Development',
      description: 'Build modern web applications using latest technologies',
      category: 'development',
      features: [
        'Responsive Design',
        'API Integration',
        'Database Management',
        'Deployment',
        'Performance Optimization',
        'Security Implementation'
      ],
      technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'MongoDB'],
      color: 'border-l-blue-500'
    },
    {
      id: 'mobile',
      title: 'Mobile Application Development',
      description: 'Create cross-platform and native mobile applications',
      category: 'development',
      features: [
        'iOS & Android',
        'Push Notifications',
        'Offline Support',
        'App Store Deployment',
        'Device APIs',
        'Performance Tuning'
      ],
      technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin'],
      color: 'border-l-purple-500'
    },
    {
      id: 'ecommerce',
      title: 'E-commerce Solutions',
      description: 'Complete online store development and management',
      category: 'business',
      features: [
        'Shopping Cart',
        'Payment Gateway',
        'Inventory Management',
        'Order Tracking',
        'Customer Dashboard',
        'Analytics'
      ],
      technologies: ['Shopify', 'WooCommerce', 'Magento', 'Custom'],
      color: 'border-l-green-500'
    },
    {
      id: 'crm',
      title: 'CRM Systems',
      description: 'Customer relationship management solutions',
      category: 'business',
      features: [
        'Lead Management',
        'Sales Pipeline',
        'Customer Support',
        'Reporting',
        'Automation',
        'Integration'
      ],
      technologies: ['Salesforce', 'HubSpot', 'Custom CRM'],
      color: 'border-l-orange-500'
    },
    {
      id: 'dashboard',
      title: 'Analytics Dashboards',
      description: 'Data visualization and business intelligence tools',
      category: 'analytics',
      features: [
        'Real-time Data',
        'Custom Reports',
        'Data Export',
        'Interactive Charts',
        'User Management',
        'Scheduled Reports'
      ],
      technologies: ['Power BI', 'Tableau', 'D3.js', 'Chart.js'],
      color: 'border-l-cyan-500'
    },
    {
      id: 'marketing',
      title: 'Digital Marketing',
      description: 'Complete digital marketing campaign management',
      category: 'marketing',
      features: [
        'SEO Optimization',
        'Social Media',
        'Email Marketing',
        'PPC Campaigns',
        'Analytics',
        'Automation'
      ],
      technologies: ['Google Ads', 'Meta Ads', 'Mailchimp', 'SEMrush'],
      color: 'border-l-pink-500'
    },
    {
      id: 'learning',
      title: 'E-Learning Platforms',
      description: 'Online education and training management systems',
      category: 'education',
      features: [
        'Course Management',
        'Video Streaming',
        'Quizzes & Tests',
        'Progress Tracking',
        'Certificates',
        'Payment Integration'
      ],
      technologies: ['Moodle', 'Teachable', 'Custom LMS'],
      color: 'border-l-indigo-500'
    },
    {
      id: 'healthcare',
      title: 'Healthcare Applications',
      description: 'Medical and healthcare management solutions',
      category: 'healthcare',
      features: [
        'Patient Records',
        'Appointment Scheduling',
        'Telemedicine',
        'Prescription Management',
        'Billing',
        'Compliance'
      ],
      technologies: ['HIPAA Compliant', 'FHIR', 'HL7'],
      color: 'border-l-red-500'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Applications' },
    { id: 'development', name: 'Development' },
    { id: 'business', name: 'Business' },
    { id: 'analytics', name: 'Analytics' },
    { id: 'marketing', name: 'Marketing' },
    { id: 'education', name: 'Education' },
    { id: 'healthcare', name: 'Healthcare' }
  ];

  const filteredApplications = selectedCategory === 'all' 
    ? trainingApplications 
    : trainingApplications.filter(app => app.category === selectedCategory);

  const handleBookDemo = (applicationId: string) => {
    setActiveForm(applicationId);
    setShowBookingForm(true);
  };

  const handleSubmit = async (e: React.FormEvent, formType: string) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    alert(`Demo request submitted for ${formType}! We will contact you soon.`);
    setShowBookingForm(false);
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 overflow-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <div className="w-5 h-5 bg-white rounded-sm"></div>
            </div>
            <div>
              <div className="text-xl font-bold">TRAINPRO</div>
              <div className="text-xs text-gray-500">Professional Training</div>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <a href="#applications" className="text-gray-700 hover:text-blue-600 transition font-medium">Applications</a>
            <a href="#templates" className="text-gray-700 hover:text-blue-600 transition font-medium">Templates</a>
            <a href="#customize" className="text-gray-700 hover:text-blue-600 transition font-medium">Customize</a>
            <button 
              onClick={() => setShowBookingForm(true)}
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-medium hover:opacity-90 transition"
            >
              Book Demo
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-600 rounded-full text-sm font-medium mb-8">
              <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
              Professional Application Training
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
                Master Any Application
              </span>
              <br />
              <span className="text-gray-800">
                From Beginner to Expert
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12 leading-relaxed">
              Comprehensive training programs for all major business applications, 
              web development platforms, and digital marketing tools.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => document.getElementById('applications')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg hover:shadow-lg transition-all"
              >
                Browse Applications
              </button>
              <button 
                onClick={() => setShowBookingForm(true)}
                className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold text-lg hover:border-blue-500 hover:text-blue-600 transition"
              >
                Free Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <div className="py-12 px-6 bg-gray-50">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '50+', label: 'Applications', color: 'text-blue-600' },
            { value: '100+', label: 'Templates', color: 'text-purple-600' },
            { value: '5000+', label: 'Students', color: 'text-green-600' },
            { value: '24/7', label: 'Support', color: 'text-orange-600' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className={`text-4xl font-bold mb-2 ${stat.color}`}>{stat.value}</div>
              <div className="text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories Filter */}
      <div className="py-8 px-6 border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  selectedCategory === category.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Applications Grid */}
      <section id="applications" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-800">
              Professional Application Training
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Master the tools and technologies that power modern businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredApplications.map((app) => (
              <div
                key={app.id}
                className={`bg-white rounded-2xl shadow-lg border-l-4 ${app.color} border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow duration-300`}
              >
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h3 className="text-2xl font-bold mb-3 text-gray-800">{app.title}</h3>
                      <p className="text-gray-600 mb-6">{app.description}</p>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <div className="text-sm font-medium text-gray-700 mb-3">Key Features:</div>
                    <div className="flex flex-wrap gap-2">
                      {app.features.slice(0, 4).map((feature, idx) => (
                        <span key={idx} className="px-3 py-1.5 bg-gray-100 text-gray-700 rounded-lg text-sm">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mb-8">
                    <div className="text-sm font-medium text-gray-700 mb-3">Technologies:</div>
                    <div className="flex flex-wrap gap-2">
                      {app.technologies.map((tech, idx) => (
                        <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-sm">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <button
                    onClick={() => handleBookDemo(app.id)}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:opacity-90 transition"
                  >
                    Book Training Demo
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Teaching Methodology */}
      <section id="templates" className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-gray-800">
              Our Teaching Methodology
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto">
              Learn effectively with our proven three-step approach
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Template-Based Learning',
                description: 'Start with ready-to-use templates to understand core concepts quickly',
                steps: ['Select Template', 'Follow Structure', 'Modify Content', 'Test Functionality'],
                color: 'from-blue-500 to-cyan-500'
              },
              {
                title: 'Step-by-Step Customization',
                description: 'Learn to modify and customize templates to fit specific requirements',
                steps: ['Analyze Requirements', 'Plan Changes', 'Implement Modifications', 'Test Thoroughly'],
                color: 'from-purple-500 to-pink-500'
              },
              {
                title: 'Project Development',
                description: 'Build complete applications from scratch with expert guidance',
                steps: ['Design Architecture', 'Develop Features', 'Testing & Debugging', 'Deployment'],
                color: 'from-green-500 to-emerald-500'
              }
            ].map((method, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${method.color} flex items-center justify-center mb-6`}>
                  <div className="text-2xl font-bold text-white">{idx + 1}</div>
                </div>
                
                <h3 className="text-2xl font-bold mb-4 text-gray-800">{method.title}</h3>
                <p className="text-gray-600 mb-8">{method.description}</p>
                
                <div className="space-y-4">
                  {method.steps.map((step, stepIdx) => (
                    <div key={stepIdx} className="flex items-center">
                      <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600"></div>
                      </div>
                      <span className="text-gray-700">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customize Section */}
      <section id="customize" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-gray-800">
                Customize Your Learning Path
              </h2>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Every learner is unique. Thats why we offer fully customizable training programs 
                tailored to your specific needs, skill level, and career goals.
              </p>
              
              <div className="space-y-6">
                {[
                  {
                    title: 'Flexible Schedule',
                    description: 'Learn at your own pace with flexible timing options'
                  },
                  {
                    title: 'Personalized Curriculum',
                    description: 'Training content customized to your specific requirements'
                  },
                  {
                    title: 'One-on-One Mentoring',
                    description: 'Direct access to industry experts for guidance'
                  },
                  {
                    title: 'Real Projects',
                    description: 'Work on actual business projects during training'
                  }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mr-4">
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg"></div>
                    </div>
                    <div>
                      <h4 className="text-xl font-semibold mb-2 text-gray-800">{item.title}</h4>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-gray-900 to-black rounded-2xl p-10 text-white">
              <h3 className="text-2xl font-bold mb-6">Start Your Journey Today</h3>
              <p className="text-gray-300 mb-8">
                Book a free consultation session with our experts to discuss your 
                learning goals and get a personalized training plan.
              </p>
              
              <button
                onClick={() => setShowBookingForm(true)}
                className="w-full py-4 bg-white text-gray-900 rounded-xl font-bold text-lg hover:bg-gray-100 transition"
              >
                Schedule Free Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 px-6 bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <div className="w-5 h-5 bg-white rounded-sm"></div>
                </div>
                <div className="text-xl font-bold">TRAINPRO</div>
              </div>
              <p className="text-gray-400 text-sm">
                Professional application training for modern businesses.
              </p>
            </div>
            
            {[
              {
                title: 'Training',
                links: ['Web Development', 'Mobile Apps', 'Digital Marketing', 'Business Apps']
              },
              {
                title: 'Resources',
                links: ['Templates', 'Documentation', 'Tutorials', 'Case Studies']
              },
              {
                title: 'Company',
                links: ['About Us', 'Contact', 'Careers', 'Partners']
              }
            ].map((section, idx) => (
              <div key={idx}>
                <h4 className="font-bold mb-4 text-gray-200">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <a href="#" className="text-gray-400 hover:text-white text-sm transition">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          
          <div className="mt-16 pt-8 border-t border-gray-800 text-center">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} TrainPro. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Booking Form Modal */}
      {showBookingForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-8">
            <button
              onClick={() => setShowBookingForm(false)}
              className="absolute top-6 right-6 text-gray-500 hover:text-gray-700"
            >
              <div className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center">
                ×
              </div>
            </button>
            
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center mx-auto mb-6">
                <div className="w-8 h-8 bg-white rounded-sm"></div>
              </div>
              <h3 className="text-2xl font-bold mb-2 text-gray-800">Book Training Demo</h3>
              <p className="text-gray-600">Fill in your details to schedule a demo</p>
            </div>
            
            <div className="space-y-6">
              {activeForm && (
                <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-blue-500 rounded-full mr-3"></div>
                    <span className="text-blue-700 font-medium">
                      Demo Request: {trainingApplications.find(a => a.id === activeForm)?.title}
                    </span>
                  </div>
                </div>
              )}
              
              <div className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all text-gray-800 placeholder-gray-500 outline-none"
                  />
                </div>
                
                <div>
                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/30 transition-all text-gray-800 placeholder-gray-500 outline-none"
                  />
                </div>
                
                <div>
                  <select className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/30 transition-all text-gray-800 outline-none">
                    <option value="">Select Application Type</option>
                    {trainingApplications.map((app) => (
                      <option key={app.id} value={app.id}>{app.title}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <textarea
                    placeholder="Tell us about your requirements..."
                    rows={4}
                    className="w-full px-5 py-3.5 rounded-xl bg-gray-50 border border-gray-200 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30 transition-all text-gray-800 placeholder-gray-500 outline-none resize-none"
                  />
                </div>
              </div>
              
              <div className="space-y-3">
                <button
                  onClick={(e) => handleSubmit(e, 'Application Training')}
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold text-lg hover:opacity-90 transition disabled:opacity-70"
                >
                  {isSubmitting ? 'Processing...' : 'Submit Request'}
                </button>
                
                <button
                  onClick={(e) => handleSubmit(e, 'Digital Marketing')}
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl font-semibold text-lg hover:opacity-90 transition disabled:opacity-70"
                >
                  {isSubmitting ? 'Processing...' : 'Digital Marketing Form'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}