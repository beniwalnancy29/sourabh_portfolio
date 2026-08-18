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
import { useTheme } from '../context/ThemeContext'
// ✅ Image import karein
import profileImage from '../assets/sourabh.png' // Apni image ka path

export default function Hero() {
  const { isDarkMode } = useTheme()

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
        isDarkMode ? 'bg-slate-950' : 'bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50'
      }`}
    >
      {/* Background gradients */}
      <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-3xl pointer-events-none -z-10 transition-colors duration-500 ${
        isDarkMode 
          ? 'bg-gradient-to-tr from-indigo-600/20 to-purple-700/20' 
          : 'bg-gradient-to-tr from-indigo-300/30 to-purple-300/20'
      }`} />
      <div className={`absolute bottom-10 right-10 w-[300px] h-[300px] rounded-full blur-2xl pointer-events-none -z-10 transition-colors duration-500 ${
        isDarkMode ? 'bg-purple-600/20' : 'bg-purple-200/30'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
        >
          {/* Left Side - Text Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            <motion.div variants={itemVariants} className="inline-block">
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold shadow-sm border transition-all duration-500 ${
                  isDarkMode
                    ? 'bg-slate-800/80 border-slate-700 text-indigo-300'
                    : 'bg-white border-indigo-200 text-indigo-700 shadow-indigo-100/50'
                }`}
              >
                <HiSparkles className={`w-4 h-4 animate-spin ${
                  isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
                }`} style={{ animationDuration: '4s' }} />
                <span>ROI-Driven Digital Marketing</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-2">
              <p className={`text-base sm:text-lg font-bold tracking-wide transition-colors duration-500 ${
                isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
              }`}>
                Hey there, I am
              </p>
              <h1
                className={`text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] transition-colors duration-500 ${
                  isDarkMode ? 'text-white' : 'text-slate-900'
                }`}
              >
                Sourabh{' '}
                <span className={`bg-gradient-to-r ${
                  isDarkMode 
                    ? 'from-indigo-400 via-purple-400 to-pink-400' 
                    : 'from-indigo-600 via-purple-600 to-pink-600'
                } bg-clip-text text-transparent`}>
                  Sharma
                </span>
              </h1>
              <p className={`text-xl sm:text-2xl font-extrabold transition-colors duration-500 ${
                isDarkMode ? 'text-slate-300' : 'text-slate-700'
              }`}>
                Digital Marketing Expert & Growth Strategist
              </p>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className={`text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium transition-colors duration-500 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              I help businesses and high-growth brands scale with high-converting Meta & Google Ads, organic SEO rankings, and ROI-focused sales funnels.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 shadow-lg hover:shadow-xl ${
                  isDarkMode
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-indigo-600/30'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-indigo-600/30'
                }`}
              >
                <span>Let's Connect</span>
                <FaArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base border transition-all duration-300 shadow-sm ${
                  isDarkMode
                    ? 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
                    : 'bg-white border-indigo-200 text-indigo-700 hover:bg-indigo-50'
                }`}
              >
                <span>View Case Studies</span>
              </motion.a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4 text-xs sm:text-sm font-semibold"
            >
              <div className={`flex items-center gap-1.5 transition-colors duration-500 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}>
                <FaCheckCircle className={`w-4 h-4 ${
                  isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
                }`} />
                <span>SEO & Paid Ads</span>
              </div>
              <div className={`flex items-center gap-1.5 transition-colors duration-500 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}>
                <FaCheckCircle className={`w-4 h-4 ${
                  isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
                }`} />
                <span>Lead Generation</span>
              </div>
              <div className={`flex items-center gap-1.5 transition-colors duration-500 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}>
                <FaCheckCircle className={`w-4 h-4 ${
                  isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
                }`} />
                <span>High ROAS Campaigns</span>
              </div>
            </motion.div>
          </div>

          {/* ✅ Right Side - Image */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Background Glow */}
            <div className={`absolute inset-0 max-w-[360px] max-h-[440px] mx-auto rounded-[2.5rem] filter blur-xl opacity-20 animate-pulse pointer-events-none transition-colors duration-500 ${
              isDarkMode 
                ? 'bg-gradient-to-tr from-indigo-600 to-purple-700' 
                : 'bg-gradient-to-tr from-indigo-500 to-purple-600'
            }`} />

            {/* ✅ Image Card */}
            <div
              className={`relative w-full max-w-[340px] sm:max-w-[370px] aspect-[4/5] rounded-[2rem] p-3 border shadow-2xl transition-all duration-500 ${
                isDarkMode
                  ? 'bg-slate-900/80 border-slate-700 shadow-slate-800/50'
                  : 'bg-white border-indigo-200/80 shadow-indigo-200/80'
              }`}
            >
              {/* ✅ Yahan apni image lagayein */}
              <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden">
                <img 
                  src={profileImage} 
                  alt="Sourabh Sharma"
                  className="w-full h-full object-cover rounded-[1.5rem]"
                />
                {/* Optional: Overlay gradient */}
                <div className={`absolute inset-0 rounded-[1.5rem] ${
                  isDarkMode 
                    ? 'bg-gradient-to-t from-slate-900/30 to-transparent' 
                    : 'bg-gradient-to-t from-indigo-500/10 to-transparent'
                }`} />
              </div>
            </div>

            {/* Floating Badge 1 - Top Left */}
            <motion.div
              variants={floatingBadgeVariants}
              animate="animate"
              className={`absolute -top-4 -left-4 sm:-left-6 flex items-center gap-3 p-3 rounded-2xl shadow-xl border backdrop-blur-md z-20 transition-all duration-500 ${
                isDarkMode 
                  ? 'bg-slate-900/95 border-slate-700 text-slate-200 shadow-slate-900/50' 
                  : 'bg-white/95 border-indigo-200 text-indigo-800 shadow-indigo-200/80'
              }`}
            >
              <div className={`p-2.5 rounded-xl transition-colors duration-500 ${
                isDarkMode ? 'bg-slate-800 text-indigo-400' : 'bg-indigo-100 text-indigo-600'
              }`}>
                <FaBullhorn className="w-4 h-4" />
              </div>
              <div className="pr-1">
                <p className={`text-[10px] font-bold uppercase transition-colors duration-500 ${
                  isDarkMode ? 'text-slate-500' : 'text-indigo-400'
                }`}>
                  Active Campaign
                </p>
                <p className={`text-xs sm:text-sm font-extrabold transition-colors duration-500 ${
                  isDarkMode ? 'text-indigo-400' : 'text-indigo-700'
                }`}>
                  Running Now
                </p>
              </div>
            </motion.div>

            {/* Floating Badge 2 - Bottom Right */}
            <motion.div
              variants={floatingBadgeVariants}
              animate="animate"
              style={{ animationDelay: '1.8s' }}
              className={`absolute -bottom-4 -right-2 sm:-right-4 flex items-center gap-3 p-3 rounded-2xl shadow-xl border backdrop-blur-md z-20 transition-all duration-500 ${
                isDarkMode 
                  ? 'bg-slate-900/95 border-slate-700 text-slate-200 shadow-slate-900/50' 
                  : 'bg-white/95 border-indigo-200 text-indigo-800 shadow-indigo-200/80'
              }`}
            >
              <div className={`p-2.5 rounded-xl transition-colors duration-500 ${
                isDarkMode ? 'bg-slate-800 text-indigo-400' : 'bg-indigo-100 text-indigo-600'
              }`}>
                <FaRocket className="w-4 h-4" />
              </div>
              <div className="pr-1">
                <p className={`text-[10px] font-bold uppercase transition-colors duration-500 ${
                  isDarkMode ? 'text-slate-500' : 'text-indigo-400'
                }`}>
                  Growth Rate
                </p>
                <p className={`text-xs sm:text-sm font-extrabold ${
                  isDarkMode ? 'text-indigo-400' : 'text-indigo-700'
                }`}>
                  +140% Leads
                </p>
              </div>
            </motion.div>

          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}