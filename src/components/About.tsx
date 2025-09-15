'use client';

import { motion, easeOut } from 'framer-motion';

export default function About() {
  const values = [
    {
      icon: '🚀',
      title: 'Innovation',
      description: 'We embrace new technologies and creative approaches to solve complex problems.'
    },
    {
      icon: '🤝',
      title: 'Partnership',
      description: 'We work as true partners with our clients, growing and learning together.'
    },
    {
      icon: '⚡',
      title: 'Agility',
      description: 'As a startup, we move fast and adapt quickly to changing needs and requirements.'
    },
    {
      icon: '💡',
      title: 'Fresh Thinking',
      description: 'We bring new perspectives and innovative solutions to every project we undertake.'
    }
  ];

  const team = [
    {
      name: 'Solvis Pahuja',
      role: 'Founder & CEO',
      image: '/api/placeholder/150/150',
      bio: 'Visionary leader driving innovation and growth. Passionate about building solutions that matter.',
      color: 'from-orange-500 to-orange-600'
    },
    {
      name: 'Shevait Verma',
      role: 'Co-Founder & CTO',
      image: '/api/placeholder/150/150',
      bio: 'Technical architect and development lead. Turning ideas into scalable digital solutions.',
      color: 'from-orange-600 to-orange-700'
    },
    {
      name: 'Bhavya Sharma',
      role: 'Head of Marketing & Operations',
      image: '/api/placeholder/150/150',
      bio: 'Strategic marketer and operations expert. Building our brand and ensuring smooth delivery.',
      color: 'from-orange-700 to-orange-800'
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

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: easeOut
      }
    }
  };

  return (
    <section id="about" className="py-24 bg-gradient-to-br from-orange-50 via-white to-orange-100 relative overflow-hidden">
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
            About VG
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We&apos;re a fresh, innovative startup passionate about creating digital solutions that make a difference. 
            Though we&apos;re new, our vision is clear and our commitment is strong.
          </p>
        </motion.div>

        {/* Story Section */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            className="animate-slide-in-left"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-3xl lg:text-4xl font-bold mb-8 text-slate-800">
              Our Journey Begins
            </h3>
            <div className="space-y-6 text-slate-600 leading-relaxed">
              <p>
                 VG Agency was founded with a simple yet powerful vision: to democratize access to high-quality digital solutions. 
                We believe that every business, regardless of size, deserves access to cutting-edge technology and creative expertise.
              </p>
              <p>
                As a startup, we bring fresh perspectives, innovative approaches, and the agility to adapt quickly to our clients&apos; needs. 
                We&apos;re not bound by legacy systems or outdated processes - we&apos;re building the future of digital services from the ground up.
              </p>
              <p>
                Our team combines youthful energy with deep technical knowledge, creating a perfect blend of creativity and execution. 
                We&apos;re excited to grow alongside our clients and build lasting partnerships that drive mutual success.
              </p>
            </div>
            
            <motion.div 
              className="flex items-center space-x-8 mt-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
            >
              {[
                { number: "Fresh", label: "Startup Energy" },
                { number: "100%", label: "Client Focused" },
                { number: "24/7", label: "Dedication" }
              ].map((stat, index) => (
                <motion.div 
                  key={stat.label}
                  className="text-center"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.5, type: "spring", stiffness: 200 }}
                  viewport={{ once: true }}
                >
                  <div className="text-4xl font-bold bg-gradient-to-r from-orange-600 to-orange-700 bg-clip-text text-transparent mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-slate-500">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="animate-slide-in-right"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-br from-orange-200/40 to-orange-300/30 rounded-3xl flex items-center justify-center backdrop-blur-xl border border-orange-200/50">
                <div className="text-8xl opacity-50">🏢</div>
              </div>
              <motion.div 
                className="absolute -bottom-8 -right-8 w-40 h-40 bg-gradient-to-br from-orange-600 to-orange-700 rounded-3xl flex items-center justify-center text-white text-3xl font-bold shadow-2xl"
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                VG
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Values Section */}
        <motion.div 
          className="mb-24"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3 
            className="text-3xl lg:text-4xl font-bold text-center mb-16 text-slate-800"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Our Values
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <motion.div
                key={value.title}
                className="text-center group"
                variants={itemVariants}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="w-20 h-20 bg-gradient-to-br from-orange-500 to-orange-600 rounded-3xl flex items-center justify-center text-3xl mx-auto mb-6 group-hover:shadow-2xl group-hover:shadow-orange-500/25 transition-all duration-300"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  {value.icon}
                </motion.div>
                <h4 className="text-2xl font-bold mb-4 text-slate-800">
                  {value.title}
                </h4>
                <p className="text-slate-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.h3 
            className="text-3xl lg:text-4xl font-bold text-center mb-16 text-slate-800"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            Meet Our Team
          </motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <motion.div
                key={member.name}
                className="text-center group"
                variants={cardVariants}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div 
                  className="relative mb-6"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className={`w-40 h-40 bg-gradient-to-br ${member.color} bg-opacity-20 rounded-full flex items-center justify-center mx-auto backdrop-blur-xl border border-orange-200/50 group-hover:shadow-2xl group-hover:shadow-orange-500/25 transition-all duration-300`}>
                    <div className="text-6xl opacity-50">👤</div>
                  </div>
                  <motion.div 
                    className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full flex items-center justify-center"
                    whileHover={{ scale: 1.2 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-4 h-4 bg-white rounded-full"></div>
                  </motion.div>
                </motion.div>
                <h4 className="text-xl font-bold mb-2 text-slate-800">
                  {member.name}
                </h4>
                <p className="text-orange-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-12 border border-orange-200/50 shadow-2xl max-w-3xl mx-auto">
            <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
              Ready to Build Something Amazing?
            </h3>
            <p className="text-slate-600 mb-8 text-lg">
              Let&apos;s start your journey together. We&apos;re excited to bring fresh ideas and innovative solutions to your project.
            </p>
            <motion.a
              href="#contact"
              className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-2xl hover:from-orange-700 hover:to-orange-800 transition-all duration-300 font-semibold text-lg shadow-2xl hover:shadow-orange-500/25"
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
