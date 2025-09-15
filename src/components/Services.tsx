'use client';

import { motion, easeOut } from 'framer-motion';

export default function Services() {
  const services = [
    {
      icon: '💻',
      title: 'Web Development',
      description: 'Custom websites and web applications built with modern technologies and best practices.',
      features: ['React & Next.js', 'Node.js & Express', 'Database Design', 'API Development'],
      color: 'from-orange-500 to-orange-600',
      gradient: 'from-orange-500/20 to-orange-600/20'
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Beautiful, intuitive user interfaces that enhance user experience and drive engagement.',
      features: ['Wireframing', 'Prototyping', 'User Research', 'Design Systems'],
      color: 'from-orange-600 to-orange-700',
      gradient: 'from-orange-600/20 to-orange-700/20'
    },
    {
      icon: '📱',
      title: 'Mobile Development',
      description: 'Native and cross-platform mobile applications for iOS and Android platforms.',
      features: ['React Native', 'Flutter', 'Native iOS/Android', 'App Store Optimization'],
      color: 'from-orange-700 to-orange-800',
      gradient: 'from-orange-700/20 to-orange-800/20'
    },
    {
      icon: '📈',
      title: 'Digital Marketing',
      description: 'Strategic digital marketing campaigns that increase brand awareness and drive conversions.',
      features: ['SEO Optimization', 'Social Media Marketing', 'Content Marketing', 'PPC Campaigns'],
      color: 'from-orange-500 to-orange-600',
      gradient: 'from-orange-500/20 to-orange-600/20'
    },
    {
      icon: '🛒',
      title: 'E-commerce Solutions',
      description: 'Complete e-commerce platforms that help businesses sell online effectively.',
      features: ['Shopify Development', 'WooCommerce', 'Payment Integration', 'Inventory Management'],
      color: 'from-orange-600 to-orange-700',
      gradient: 'from-orange-600/20 to-orange-700/20'
    },
    {
      icon: '🔧',
      title: 'Maintenance & Support',
      description: 'Ongoing maintenance, updates, and technical support to keep your digital assets running smoothly.',
      features: ['24/7 Monitoring', 'Security Updates', 'Performance Optimization', 'Technical Support'],
      color: 'from-orange-700 to-orange-800',
      gradient: 'from-orange-700/20 to-orange-800/20'
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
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
    <section id="services" className="py-24 bg-gradient-to-br from-orange-50 via-white to-orange-100 relative overflow-hidden">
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
            Our Services
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We offer comprehensive digital solutions to help your business grow and succeed in the digital world.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
                      {services.map((service) => (
            <motion.div
              key={service.title}
              className="group relative"
              variants={cardVariants}
              whileHover={{ y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl p-8 border border-orange-200/50 shadow-2xl hover:shadow-orange-500/20 transition-all duration-500 overflow-hidden">
                {/* Background Gradient */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                {/* Icon */}
                <motion.div 
                  className="relative z-10 mb-6"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <div className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center text-3xl shadow-lg group-hover:shadow-2xl transition-all duration-300`}>
                    {service.icon}
                  </div>
                </motion.div>

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-2xl font-bold mb-4 text-slate-800 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-orange-600 group-hover:to-orange-700 group-hover:bg-clip-text transition-all duration-300">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 mb-6 leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                    {service.description}
                  </p>

                  {/* Features List */}
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <motion.li 
                        key={feature} 
                        className="flex items-center text-slate-500 group-hover:text-slate-600 transition-colors duration-300"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: featureIndex * 0.1 }}
                      >
                        <div className={`w-2 h-2 bg-gradient-to-r ${service.color} rounded-full mr-3 flex-shrink-0`}></div>
                        {feature}
                      </motion.li>
                    ))}
                  </ul>

                  {/* Hover Effect Border */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.color} rounded-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 -z-10`}></div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
