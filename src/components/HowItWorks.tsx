'use client';

import { motion } from 'framer-motion';
import { easeOut } from 'framer-motion';

export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Share Your Project Details",
      description: "Have a project requirement or need a project idea? We'll develop any type of project - from your specific requirements or we can create a custom project that matches your course needs.",
      icon: "📋"
    },
    {
      number: "02",
      title: "Development & Updates",
      description: "Our expert team develops your project with regular updates and progress reports. You can request changes and modifications at any stage.",
      icon: "⚙️",
      subItems: [
        { icon: "🎨", title: "Planning", subtitle: "Architecture & Design" },
        { icon: "💻", title: "Development", subtitle: "Core functionality" },
        { icon: "🧪", title: "Testing", subtitle: "QA & Bug fixes" },
        { icon: "📚", title: "Documentation", subtitle: "Guide & Reports" }
      ]
    },
    {
      number: "03",
      title: "Project Delivery",
      description: "Receive your complete project with full documentation, source code, and implementation guide. We ensure everything meets your requirements.",
      icon: "📦",
      deliverables: [
        { item: "Source Code", status: "✓ Complete" },
        { item: "Documentation", status: "✓ Included" },
        { item: "Test Cases", status: "✓ Provided" },
        { item: "Setup Guide", status: "✓ Included" },
        { item: "Demo Video", status: "✓ Available" },
        { item: "Support", status: "✓ 30 Days Free" },
        { item: "Revisions", status: "✓ Unlimited" }
      ]
    }
  ];

  const projectTypes = [
    "Web Apps", "Mobile Apps", "Cloud Computing", "DevOps", "AI/ML", "Data Science"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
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
    <section id="how-it-works" className="py-24 bg-gradient-to-br from-orange-50 via-white to-orange-100 relative overflow-hidden">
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
            How It Works
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Get your project done in three simple steps
          </p>
        </motion.div>

        {/* Project Development Options */}
        <motion.div 
          className="mb-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div 
            className="grid lg:grid-cols-2 gap-12 items-center"
            variants={itemVariants}
          >
            <div>
              <h3 className="text-3xl font-bold mb-6 text-slate-800">
                Project Development Options
              </h3>
              <div className="space-y-6">
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-orange-200/50">
                  <h4 className="text-xl font-semibold mb-3 text-slate-800">Your Project Requirements</h4>
                  <p className="text-slate-600">We&apos;ll develop exactly what you need for your course</p>
                </div>
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-orange-200/50">
                  <h4 className="text-xl font-semibold mb-3 text-slate-800">Custom Project Creation</h4>
                  <p className="text-slate-600">We&apos;ll create a project that meets your course criteria</p>
                </div>
                <div className="bg-white/80 backdrop-blur-xl rounded-2xl p-6 border border-orange-200/50">
                  <h4 className="text-xl font-semibold mb-3 text-slate-800">Quick Project Quote</h4>
                  <p className="text-slate-600">Get project cost and timeline instantly</p>
                </div>
              </div>
            </div>
            
            <div>
              <h4 className="text-2xl font-semibold mb-6 text-slate-800">All Project Types</h4>
              <div className="flex flex-wrap gap-3">
                {projectTypes.map((type, index) => (
                  <motion.span
                    key={type}
                    className="px-4 py-2 bg-gradient-to-r from-orange-100/50 to-orange-200/50 text-orange-700 rounded-full text-sm font-medium border border-orange-300/50"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                  >
                    {type}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Steps */}
        <motion.div 
          className="space-y-16"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              className={`flex flex-col lg:flex-row gap-12 items-center ${
                index % 2 === 1 ? 'lg:flex-row-reverse' : ''
              }`}
              variants={itemVariants}
            >
              {/* Step Content */}
              <div className="flex-1">
                <div className="flex items-center mb-6">
                  <motion.div 
                    className="w-16 h-16 bg-gradient-to-r from-orange-600 to-orange-700 rounded-2xl flex items-center justify-center text-2xl font-bold text-white mr-6"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {step.number}
                  </motion.div>
                  <div>
                    <h3 className="text-3xl font-bold text-slate-800">{step.title}</h3>
                    <p className="text-slate-600 mt-2">{step.description}</p>
                  </div>
                </div>

                {/* Step-specific content */}
                {step.subItems && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                    {step.subItems.map((item, itemIndex) => (
                      <motion.div
                        key={item.title}
                        className="bg-white/80 backdrop-blur-xl rounded-xl p-4 border border-orange-200/50 text-center"
                        whileHover={{ y: -5, scale: 1.05 }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: itemIndex * 0.1 }}
                        viewport={{ once: true }}
                      >
                        <div className="text-2xl mb-2">{item.icon}</div>
                        <h4 className="font-semibold text-slate-800 text-sm">{item.title}</h4>
                        <p className="text-slate-500 text-xs">{item.subtitle}</p>
                      </motion.div>
                    ))}
                  </div>
                )}

                {step.deliverables && (
                  <div className="mt-8">
                    <h4 className="text-xl font-semibold mb-4 text-slate-800">Project Deliverables</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {step.deliverables.map((deliverable, delIndex) => (
                        <motion.div
                          key={deliverable.item}
                          className="flex items-center justify-between bg-white/80 backdrop-blur-xl rounded-xl p-4 border border-orange-200/50"
                          whileHover={{ x: 5 }}
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          transition={{ delay: delIndex * 0.1 }}
                          viewport={{ once: true }}
                        >
                          <span className="text-slate-600">{deliverable.item}</span>
                          <span className="text-green-600 font-semibold">{deliverable.status}</span>
                        </motion.div>
                      ))}
                    </div>
                    <div className="mt-6 p-4 bg-gradient-to-r from-green-100/50 to-orange-100/50 rounded-xl border border-green-300/50">
                      <p className="text-green-700 font-semibold">+ Free post-delivery support</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Step Visual */}
              <div className="flex-1 flex justify-center">
                <motion.div 
                  className="w-64 h-64 bg-gradient-to-br from-orange-200/40 to-orange-300/30 rounded-3xl flex items-center justify-center backdrop-blur-xl border border-orange-200/50"
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="text-8xl opacity-60">{step.icon}</div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <div className="bg-gradient-to-r from-orange-100/50 to-orange-200/50 backdrop-blur-xl rounded-3xl p-12 border border-orange-200/50">
            <h3 className="text-3xl font-bold mb-4 text-slate-800">Ready to Start Your Project?</h3>
            <p className="mb-8 text-slate-600 text-lg">
              Get started with your project today and experience our streamlined development process.
            </p>
            <motion.a
              href="#contact"
              className="inline-flex items-center px-10 py-4 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-2xl hover:from-orange-700 hover:to-orange-800 transition-all duration-300 font-semibold text-lg shadow-2xl hover:shadow-orange-500/25"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Get Started Now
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
