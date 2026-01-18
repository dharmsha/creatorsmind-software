"use client";

import ProjectCard from './ProjectCard';
import { useState, useEffect } from 'react';
import { db } from '@/lib/firebase';
import { collection, getDocs } from 'firebase/firestore';

const ProjectsSection = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        // Check if Firebase is configured
        if (db) {
          const querySnapshot = await getDocs(collection(db, "projects"));
          const projectsData = [];
          querySnapshot.forEach((doc) => {
            projectsData.push({ id: doc.id, ...doc.data() });
          });
          setProjects(projectsData.length > 0 ? projectsData : mockProjects);
        } else {
          // Use mock data if Firebase is not configured
          setProjects(mockProjects);
        }
      } catch (error) {
        console.log("Error fetching projects, using mock data:", error);
        setProjects(mockProjects);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const mockProjects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'Full-featured online store with inventory management and payment processing.',
      tech: ['Next.js', 'Firebase', 'Stripe', 'Tailwind'],
      category: 'Web App',
      image: '/projects/ecommerce.jpg'
    },
    {
      id: 2,
      title: 'Fitness Tracking App',
      description: 'Mobile application for workout tracking and progress monitoring.',
      tech: ['React Native', 'Firebase', 'Chart.js'],
      category: 'Mobile App',
      image: '/projects/fitness.jpg'
    },
    {
      id: 3,
      title: 'SaaS Dashboard',
      description: 'Analytics dashboard for SaaS companies with real-time data visualization.',
      tech: ['Next.js', 'Firebase', 'Recharts', 'Tailwind'],
      category: 'Web App',
      image: '/projects/dashboard.jpg'
    },
  ];

  if (loading) {
    return (
      <section id="projects" className="section-padding bg-gray-50">
        <div className="container-custom">
          <div className="text-center">
            <div className="animate-pulse">
              <div className="h-12 bg-gray-300 rounded w-1/3 mx-auto mb-4"></div>
              <div className="h-6 bg-gray-300 rounded w-1/2 mx-auto mb-8"></div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="bg-gray-200 rounded-xl h-64"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="projects" className="section-padding bg-gray-50">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2>Our <span className="text-blue-600">Projects</span></h2>
          <p className="text-gray-600 text-lg mt-4">
            Explore some of our recent work building digital solutions for clients.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        
        <div className="text-center mt-12">
          <a href="/projects" className="btn-primary">
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;