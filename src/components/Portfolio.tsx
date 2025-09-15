'use client';

import { useState } from 'react';
import { motion, AnimatePresence, easeOut } from 'framer-motion';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', name: 'All Projects' },
    { id: 'web', name: 'Web Development' },
    { id: 'mobile', name: 'Mobile Apps' },
    { id: 'design', name: 'UI/UX Design' },
    { id: 'marketing', name: 'Digital Marketing' }
  ];

  const projects = [
    {
      id: 1,
      title: 'E-commerce Platform',
      category: 'web',
      image: '/api/placeholder/400/300',
      description: 'Modern e-commerce platform with advanced features and seamless user experience.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      link: '#',
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 2,
      title: 'Fitness Tracking App',
      category: 'mobile',
      image: '/api/placeholder/400/300',
      description: 'Cross-platform mobile app for fitness tracking and workout planning.',
      technologies: ['React Native', 'Firebase', 'Redux', 'Expo'],
      link: '#',
      color: 'from-orange-600 to-orange-700'
    },
    {
      id: 3,
      title: 'Corporate Website Redesign',
      category: 'design',
      image: '/api/placeholder/400/300',
      description: 'Complete redesign of corporate website with modern UI/UX principles.',
      technologies: ['Figma', 'Adobe XD', 'HTML/CSS', 'JavaScript'],
      link: '#',
      color: 'from-orange-700 to-orange-800'
    },
    {
      id: 4,
      title: 'Digital Marketing Campaign',
      category: 'marketing',
      image: '/api/placeholder/400/300',
      description: 'Comprehensive digital marketing campaign that increased conversions by 300%.',
      technologies: ['Google Ads', 'Facebook Ads', 'SEO', 'Analytics'],
      link: '#',
      color: 'from-orange-500 to-orange-600'
    },
    {
      id: 5,
      title: 'SaaS Dashboard',
      category: 'web',
      image: '/api/placeholder/400/300',
      description: 'Complex SaaS dashboard with real-time analytics and reporting features.',
      technologies: ['Vue.js', 'Python', 'PostgreSQL', 'Docker'],
      link: '#',
      color: 'from-orange-600 to-orange-700'
    },
    {
      id: 6,
      title: 'Food Delivery App',
      category: 'mobile',
      image: '/api/placeholder/400/300',
      description: 'Food delivery mobile application with real-time tracking and payment integration.',
      technologies: ['Flutter', 'Firebase', 'Google Maps', 'PayPal'],
      link: '#',
      color: 'from-orange-700 to-orange-800'
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: easeOut
      }
    }
  };

  return (
    <section id="portfolio" className="py-24 bg-gradient-to-br from-orange-50 via-white to-orange-100 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            Our Portfolio
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Explore our latest projects and see how we&apos;ve helped businesses achieve their digital goals.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div 
          className="flex flex-wrap justify-center gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {filters.map((filter) => (
            <motion.button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-8 py-3 rounded-2xl font-medium transition-all duration-300 backdrop-blur-sm ${
                activeFilter === filter.id
                  ? 'bg-gradient-to-r from-orange-600 to-orange-700 text-white shadow-2xl shadow-orange-500/25'
                  : 'bg-white/80 text-slate-700 hover:bg-white border border-orange-200/50'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {filter.name}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeFilter}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.3 }}
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                className="group relative"
                variants={itemVariants}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl overflow-hidden border border-orange-200/50 shadow-2xl hover:shadow-orange-500/20 transition-all duration-500">
                  {/* Project Image */}
                  <div className="relative overflow-hidden h-56">
                    <div className={`w-full h-full bg-gradient-to-br ${project.color} bg-opacity-20 flex items-center justify-center`}>
                      <div className="text-6xl opacity-50">📱</div>
                    </div>
                    <motion.div 
                      className="absolute inset-0 bg-black/60 flex items-center justify-center"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.a
                        href={project.link}
                        className="px-8 py-3 bg-white text-slate-800 rounded-2xl font-semibold hover:bg-gray-100 transition-colors duration-300"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        View Project
                      </motion.a>
                    </motion.div>
                  </div>

                  {/* Project Content */}
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-3 text-slate-800 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-orange-600 group-hover:to-orange-700 group-hover:bg-clip-text transition-all duration-300">
                      {project.title}
                    </h3>
                    <p className="text-slate-600 mb-6 leading-relaxed">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-4 py-2 bg-orange-100/50 text-slate-700 text-sm rounded-full backdrop-blur-sm border border-orange-200/50"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Category Badge */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium capitalize bg-gradient-to-r from-orange-600 to-orange-700 bg-clip-text text-transparent">
                        {project.category}
                      </span>
                      <motion.a
                        href={project.link}
                        className="text-orange-600 hover:text-orange-700 transition-colors duration-300"
                        whileHover={{ scale: 1.2 }}
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </motion.a>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty State */}
        <AnimatePresence>
          {filteredProjects.length === 0 && (
            <motion.div 
              className="text-center py-16"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-8xl mb-6">🔍</div>
              <h3 className="text-2xl font-semibold mb-3 text-slate-800">No projects found</h3>
              <p className="text-slate-600 text-lg">
                We&apos;re working on new projects in this category. Check back soon!
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA Section */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-orange-100/50 to-orange-200/50 backdrop-blur-xl rounded-3xl p-12 border border-orange-200/50 shadow-2xl">
            <h3 className="text-3xl font-bold mb-4 text-slate-800">Ready to Start Your Project?</h3>
            <p className="mb-8 text-slate-600 text-lg opacity-90">
              Let&apos;s create something amazing together. Get in touch to discuss your ideas.
            </p>
            <motion.a
              href="#contact"
              className="inline-flex items-center px-10 py-4 bg-orange-600 text-white rounded-2xl hover:bg-orange-700 transition-colors duration-300 font-semibold text-lg shadow-2xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Start Your Project
              <motion.svg 
                className="ml-2 w-5 h-5" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </motion.svg>
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
