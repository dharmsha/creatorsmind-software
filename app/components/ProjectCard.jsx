"use client";

import { useState } from 'react';
import Link from 'next/link';
import { ExternalLink, Github, Eye, ChevronRight } from 'lucide-react';

const ProjectCard = ({ project }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Color based on category
  const categoryColors = {
    web: 'bg-blue-100 text-blue-800',
    mobile: 'bg-green-100 text-green-800',
    saas: 'bg-purple-100 text-purple-800',
    ecommerce: 'bg-orange-100 text-orange-800',
    default: 'bg-gray-100 text-gray-800'
  };

  const getCategoryColor = (category) => {
    return categoryColors[category] || categoryColors.default;
  };

  return (
    <div 
      className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Project Image/Preview */}
      <div className="relative h-56 overflow-hidden">
        <div className={`absolute inset-0 bg-gradient-to-br ${getCategoryColor(project.category).split(' ')[0].replace('text-', 'from-')} to-gray-100 transition-transform duration-700 ${isHovered ? 'scale-110' : 'scale-100'}`}></div>
        
        {/* Tech Stack Badges */}
        <div className="absolute top-4 left-4 flex flex-wrap gap-2">
          {project.tech?.slice(0, 3).map((tech, index) => (
            <span 
              key={index}
              className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-700 shadow-sm"
            >
              {tech}
            </span>
          ))}
        </div>
        
        {/* Category Badge */}
        <div className="absolute top-4 right-4">
          <span className={`px-3 py-1.5 rounded-full text-xs font-semibold ${getCategoryColor(project.category)}`}>
            {project.category === 'web' ? 'Web App' : 
             project.category === 'mobile' ? 'Mobile App' : 
             project.category === 'saas' ? 'SaaS' : 
             project.category === 'ecommerce' ? 'E-commerce' : 'Project'}
          </span>
        </div>
        
        {/* Hover Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-lg text-gray-800 font-medium hover:bg-gray-50 transition-colors">
              <Eye className="w-4 h-4" />
              Live Demo
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 rounded-lg text-white font-medium hover:bg-black transition-colors">
              <Github className="w-4 h-4" />
              Code
            </button>
          </div>
        </div>
      </div>
      
      {/* Project Content */}
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
              {project.title}
            </h3>
            <div className="flex items-center gap-2 mt-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-600 font-medium">Live</span>
            </div>
          </div>
          
          <div className={`p-2 rounded-lg transition-all duration-300 ${isHovered ? 'bg-blue-50 text-blue-600 rotate-12' : 'bg-gray-50 text-gray-400'}`}>
            <ChevronRight className="w-5 h-5" />
          </div>
        </div>
        
        <p className="text-gray-600 mb-6 line-clamp-2">
          {project.description}
        </p>
        
        {/* Project Details */}
        <div className="space-y-4">
          {/* Tech Stack */}
          <div>
            <div className="text-sm text-gray-500 mb-2">Tech Stack</div>
            <div className="flex flex-wrap gap-2">
              {project.tech?.map((tech, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          
          {/* Features */}
          {project.features && (
            <div>
              <div className="text-sm text-gray-500 mb-2">Key Features</div>
              <div className="flex flex-wrap gap-2">
                {project.features.slice(0, 3).map((feature, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1.5 bg-blue-50 text-blue-700 text-xs rounded-lg font-medium"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
        
        {/* View Project Button */}
        <div className="mt-6 pt-6 border-t border-gray-100">
          <Link 
            href={project.link || '#'}
            className="inline-flex items-center justify-center w-full px-4 py-3 bg-gray-50 text-gray-700 font-medium rounded-lg hover:bg-gray-100 transition-colors group/link"
          >
            <span>View Project Details</span>
            <ExternalLink className="w-4 h-4 ml-2 opacity-0 -translate-x-2 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all" />
          </Link>
        </div>
      </div>
      
      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-purple-500/10 -translate-y-16 translate-x-16 rotate-45"></div>
      </div>
    </div>
  );
};

export default ProjectCard;