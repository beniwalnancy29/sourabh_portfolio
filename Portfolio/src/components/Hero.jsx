import React from 'react'
import { motion } from 'framer-motion'
import { 
  FaArrowRight, 
  FaBullhorn, 
  FaRocket, 
  FaCheckCircle,
  FaUserAlt
} from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'

export default function Hero({ isDarkMode = false }) {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
    },
  }

  const floatingBadgeVariants = {
    animate: {
      y: [0, -10, 0],
      transition: {
        duration: 3.5,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  }

  return (
    <section
      className={`relative min-h-[90vh] flex items-center justify-center overflow-hidden transition-colors duration-500 py-16 lg:py-20 ${
        isDarkMode ? 'bg-sky-50/60' : 'bg-slate-50/50'
      }`}
    >
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-sky-300/30 to-blue-200/20 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-sky-200/30 rounded-full blur-2xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
        >
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            <motion.div variants={itemVariants} className="inline-block">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold shadow-sm border transition-all ${
                  isDarkMode
                    ? 'bg-sky-100/80 border-sky-300 text-sky-900'
                    : 'bg-white border-sky-200 text-sky-700'
                }`}
              >
                <HiSparkles className="text-sky-500 w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
                <span>ROI-Driven Digital Marketing</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-2">
              <p className={`text-base sm:text-lg font-bold tracking-wide transition-colors duration-500 ${
                isDarkMode ? 'text-sky-700' : 'text-sky-600'
              }`}>
                Hey there, I am
              </p>
              <h1
                className={`text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] transition-colors duration-500 ${
                  isDarkMode ? 'text-sky-950' : 'text-slate-900'
                }`}
              >
                Sourabh{' '}
                <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Sharma
                </span>
              </h1>
              <p className={`text-xl sm:text-2xl font-extrabold transition-colors duration-500 ${
                isDarkMode ? 'text-sky-900/90' : 'text-slate-700'
              }`}>
                Digital Marketing Expert & Growth Strategist
              </p>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className={`text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium transition-colors duration-500 ${
                isDarkMode ? 'text-sky-900/80' : 'text-slate-600'
              }`}
            >
              I help businesses and high-growth brands scale with high-converting Meta & Google Ads, organic SEO rankings, and ROI-focused sales funnels.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
             
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base border transition-all duration-300 ${
                  isDarkMode
                    ? 'bg-white/80 border-sky-300 text-sky-900 hover:bg-sky-100'
                    : 'bg-white border-slate-200 text-slate-800 hover:bg-gray-50'
                } shadow-sm`}
              >
                <span>View Case Studies</span>
              </motion.a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4 text-xs sm:text-sm font-semibold"
            >
              <div className="flex items-center gap-1.5 text-slate-600">
                <FaCheckCircle className="text-sky-500 w-4 h-4" />
                <span>SEO & Paid Ads</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-600">
                <FaCheckCircle className="text-sky-500 w-4 h-4" />
                <span>Lead Generation</span>
              </div>
              <div className="flex items-center gap-1.5 text-slate-600">
                <FaCheckCircle className="text-sky-500 w-4 h-4" />
                <span>High ROAS Campaigns</span>
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="absolute inset-0 max-w-[360px] max-h-[440px] mx-auto bg-gradient-to-tr from-sky-400 to-blue-600 rounded-[2.5rem] filter blur-xl opacity-20 animate-pulse pointer-events-none" />

            <div
              className={`relative w-full max-w-[340px] sm:max-w-[370px] aspect-[4/5] rounded-[2rem] p-3 border shadow-2xl transition-all duration-500 ${
                isDarkMode
                  ? 'bg-sky-100/80 border-sky-300 shadow-sky-200/50'
                  : 'bg-white border-slate-200/80 shadow-slate-200/80'
              }`}
            >
              <div className={`relative w-full h-full rounded-[1.5rem] border-2 border-dashed flex flex-col items-center justify-center transition-all ${
                isDarkMode 
                  ? 'bg-sky-50/50 border-sky-300/80 text-sky-400' 
                  : 'bg-slate-50 border-slate-300 text-slate-400'
              }`}>
                <div className={`p-4 rounded-full mb-2 ${
                  isDarkMode ? 'bg-sky-200/50 text-sky-600' : 'bg-slate-200/60 text-slate-400'
                }`}>
                  <FaUserAlt className="w-8 h-8" />
                </div>
                <span className="text-xs font-semibold tracking-wide">Photo Space</span>
              </div>
            </div>

            <motion.div
              variants={floatingBadgeVariants}
              animate="animate"
              className={`absolute -top-4 -left-4 sm:-left-6 flex items-center gap-3 p-3 rounded-2xl shadow-xl border backdrop-blur-md z-20 ${
                isDarkMode 
                  ? 'bg-white/95 border-sky-200 text-sky-950 shadow-sky-300/30' 
                  : 'bg-white border-slate-100 text-slate-800 shadow-slate-200/80'
              }`}
            >
              <div className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">
                <FaBullhorn className="w-4 h-4" />
              </div>
              <div className="pr-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Average ROAS</p>
                <p className="text-xs sm:text-sm font-extrabold text-slate-900">4.8x Return</p>
              </div>
            </motion.div>

            <motion.div
              variants={floatingBadgeVariants}
              animate="animate"
              style={{ animationDelay: '1.8s' }}
              className={`absolute -bottom-4 -right-2 sm:-right-4 flex items-center gap-3 p-3 rounded-2xl shadow-xl border backdrop-blur-md z-20 ${
                isDarkMode 
                  ? 'bg-white/95 border-sky-200 text-sky-950 shadow-sky-300/30' 
                  : 'bg-white border-slate-100 text-slate-800 shadow-slate-200/80'
              }`}
            >
              <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">
                <FaRocket className="w-4 h-4" />
              </div>
              <div className="pr-1">
                <p className="text-[10px] font-bold text-slate-400 uppercase">Growth Rate</p>
                <p className="text-xs sm:text-sm font-extrabold text-emerald-600">+140% Leads</p>
              </div>
            </motion.div>

          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}