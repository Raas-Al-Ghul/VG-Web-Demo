'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, easeOut, easeInOut } from 'framer-motion';

export default function Hero() {
  const [currentText, setCurrentText] = useState(0);
  const texts = [
    'Web Development',
    'UI/UX Design',
    'Brand Strategy',
    'E-commerce Solutions'
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentText((prev) => (prev + 1) % texts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [texts.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.8,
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

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: easeInOut
      }
    }
  };

  const ctaOverlayVariants = {
    rest: { x: "-100%", opacity: 0 },
    hover: { x: 0, opacity: 1, transition: { duration: 0.35, ease: easeOut } }
  };

  const ctaTextVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.02, transition: { duration: 0.2, ease: easeOut } }
  };



  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24">
      {/* Modern Background with Gradient Mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-50 via-white to-orange-100"></div>
      
      {/* Animated Background Elements */}
      <motion.div 
        className="absolute inset-0 overflow-hidden"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.div 
          className="absolute top-20 left-10 w-96 h-96 bg-orange-200/40 rounded-full blur-3xl"
          variants={floatingVariants}
          animate="animate"
        ></motion.div>
        <motion.div 
          className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-orange-300/30 rounded-full blur-3xl"
          variants={floatingVariants}
          animate="animate"
          style={{ animationDelay: "2s" }}
        ></motion.div>
        <motion.div 
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-400/20 rounded-full blur-3xl"
          variants={floatingVariants}
          animate="animate"
          style={{ animationDelay: "1s" }}
        ></motion.div>
      </motion.div>

      {/* Modern Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.03)_1px,transparent_1px)] bg-[size:60px_60px]"></div>

      {/* Floating Particles */}
      <motion.div
        className="absolute inset-0"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-orange-400/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.5}s`
            }}
            variants={floatingVariants}
            animate="animate"
          />
        ))}
      </motion.div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div 
          className="text-center max-w-5xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Main Heading */}
          <motion.h1 
            className="text-5xl sm:text-6xl lg:text-8xl font-bold mb-8 leading-tight"
            variants={itemVariants}
          >
            <span className="block text-slate-800 mb-4">We Create</span>
            <AnimatePresence mode="wait">
              <motion.span
                key={currentText}
                className="block bg-gradient-to-r from-orange-600 via-orange-500 to-orange-700 bg-clip-text text-transparent"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: easeInOut }}
              >
                {texts[currentText]}
              </motion.span>
            </AnimatePresence>
            <span className="block text-slate-800 mt-4">That Drive Results</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            className="text-xl sm:text-2xl lg:text-3xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed"
            variants={itemVariants}
          >
            We&apos;re a fresh startup bringing innovative digital solutions to life. 
            With cutting-edge technology and creative thinking, we help businesses 
            transform their ideas into powerful digital experiences.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
            variants={itemVariants}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial="rest"
              animate="rest"
              variants={{
                rest: {},
                hover: {}
              }}
            >
              <Link
                href="#contact"
                className="group relative px-10 py-5 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-2xl font-semibold text-lg shadow-2xl hover:shadow-orange-500/25 transition-all duration-300 overflow-hidden"
              >
                <motion.span className="relative z-10" variants={ctaTextVariants}>
                  Start Your Journey
                </motion.span>
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-orange-700 to-orange-800"
                  variants={ctaOverlayVariants}
                />
              </Link>
            </motion.div>
            
            {/* <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link
                href="#portfolio"
                className="group px-10 py-5 border-2 border-orange-300 text-orange-700 rounded-2xl hover:bg-orange-50 backdrop-blur-sm transition-all duration-300 font-semibold text-lg"
              >
                View Our Work
                <motion.span
                  className="ml-2 inline-block"
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  →
                </motion.span>
              </Link>
            </motion.div> */}
          </motion.div>

                     {/* Stats */}
           <motion.div 
             className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto mb-20"
             variants={itemVariants}
           >
             {[
               { number: "Fresh", label: "Startup Energy" },
               { number: "100%", label: "Client Focused" },
               { number: "24/7", label: "Dedication" },
               { number: "Fast", label: "Delivery" }
             ].map((stat, index) => (
               <motion.div
                 key={stat.label}
                 className="text-center group"
                 whileHover={{ y: -5 }}
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: index * 0.1 }}
               >
                 <motion.div 
                   className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-orange-600 to-orange-700 bg-clip-text text-transparent mb-2"
                   initial={{ scale: 0 }}
                   animate={{ scale: 1 }}
                   transition={{ delay: index * 0.1 + 0.5, type: "spring", stiffness: 200 }}
                 >
                   {stat.number}
                 </motion.div>
                 <div className="text-slate-600 font-medium">{stat.label}</div>
               </motion.div>
             ))}
           </motion.div>

           
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
      >
        <motion.div
          className="w-6 h-10 border-2 border-orange-300 rounded-full flex justify-center"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <motion.div 
            className="w-1 h-3 bg-orange-500 rounded-full mt-2"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
