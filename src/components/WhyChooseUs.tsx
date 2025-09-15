'use client';

import { motion } from 'framer-motion';
import { easeOut } from 'framer-motion';

export default function WhyChooseUs() {
  const features = [
    {
      icon: "🛟",
      title: "24/7 Support",
      description: "Get instant help and updates about your project through our dedicated support team."
    },
    {
      icon: "⏰",
      title: "On-time Delivery",
      description: "We ensure your project is delivered well before the deadline, giving you time to review."
    },
    {
      icon: "🎓",
      title: "Academic Standards",
      description: "Projects that meet academic requirements and coding best practices."
    },
    {
      icon: "🔄",
      title: "Unlimited Revisions",
      description: "We will revise until you are completely satisfied with your project."
    },
    {
      icon: "✅",
      title: "Quality Assurance",
      description: "Rigorous testing and code review before delivery to ensure perfect functionality."
    },
    {
      icon: "🔒",
      title: "Confidential",
      description: "Your project details and personal information remain completely confidential."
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
    hidden: { opacity: 0, y: 30 },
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
    <section id="why-choose-us" className="py-24 bg-gradient-to-br from-orange-50 via-white to-orange-100 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent">
            Why Choose <span className="bg-gradient-to-r from-orange-600 to-orange-700 bg-clip-text text-transparent">VG</span>
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Experience excellence in project development with our comprehensive service offerings
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="group bg-white/80 backdrop-blur-xl rounded-2xl p-8 border border-orange-200/50 hover:border-orange-300/50 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/10"
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className="flex items-start space-x-4">
                <motion.div 
                  className="text-4xl group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  {feature.icon}
                </motion.div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-800 mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-orange-600 group-hover:to-orange-700 group-hover:bg-clip-text transition-all duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-orange-100/50 to-orange-200/50 backdrop-blur-xl rounded-3xl p-12 border border-orange-200/50">
            <h3 className="text-3xl font-bold mb-4 text-slate-800">Ready to Experience Excellence?</h3>
            <p className="mb-8 text-slate-600 text-lg">
              Join hundreds of satisfied students who have achieved their academic goals with our expert project development services.
            </p>
            <motion.a
              href="#contact"
              className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-2xl hover:from-orange-700 hover:to-orange-800 transition-all duration-300 font-semibold text-lg shadow-2xl hover:shadow-orange-500/25"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Schedule a Consultation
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
