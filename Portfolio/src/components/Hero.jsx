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

  // Color palette (same as Navbar, so the two blend together)
  // Dark : bg #121212 | card #1C1C1C | text #FAF3E0 | secondary #A0A0A0 | accent #2EC4B6 | button text #121212
  // Light: bg #FAF3E0 -> #E6F7F5 | card #FFFFFF | text #121212 | secondary #5F6368 | accent #0F9D8F | button text #FFFFFF | border #E5E7EB
  const t = isDarkMode
    ? {
        sectionBg: 'bg-[#121212]',
        blobMain: 'bg-[#2EC4B6]/10',
        blobSmall: 'bg-[#2EC4B6]/10',
        pill: 'bg-[#1C1C1C] border-[#FAF3E0]/10 text-[#A0A0A0]',
        mainText: 'text-[#FAF3E0]',
        secondaryText: 'text-[#A0A0A0]',
        accentText: 'text-[#2EC4B6]',
        primaryBtn: 'bg-[#2EC4B6] text-[#121212] shadow-[#2EC4B6]/30',
        outlineBtn: 'bg-transparent border-[#FAF3E0]/30 text-[#FAF3E0] hover:bg-[#FAF3E0]/10',
        photoGlow: 'bg-[#2EC4B6]',
        photoCard: 'bg-[#1C1C1C] border-[#FAF3E0]/10 shadow-black/50',
        photoOverlay: 'bg-gradient-to-t from-[#121212]/30 to-transparent',
        badgeCard: 'bg-[#1C1C1C]/95 border-[#FAF3E0]/10 shadow-black/50',
        badgeIcon: 'bg-[#121212] text-[#FAF3E0]',
      }
    : {
        sectionBg: 'bg-gradient-to-br from-[#FAF3E0] to-[#E6F7F5]',
        blobMain: 'bg-[#0F9D8F]/10',
        blobSmall: 'bg-[#0F9D8F]/10',
        pill: 'bg-[#FFFFFF] border-[#E5E7EB] text-[#5F6368]',
        mainText: 'text-[#121212]',
        secondaryText: 'text-[#5F6368]',
        accentText: 'text-[#0F9D8F]',
        primaryBtn: 'bg-[#0F9D8F] text-[#FFFFFF] shadow-[#0F9D8F]/30',
        outlineBtn: 'bg-transparent border-[#121212]/20 text-[#121212] hover:bg-[#121212]/5',
        photoGlow: 'bg-[#0F9D8F]',
        photoCard: 'bg-[#FFFFFF] border-[#E5E7EB] shadow-black/10',
        photoOverlay: 'bg-gradient-to-t from-[#121212]/10 to-transparent',
        badgeCard: 'bg-[#FFFFFF]/95 border-[#E5E7EB] shadow-black/10',
        badgeIcon: 'bg-[#F8F9FA] text-[#121212]',
      }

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
      className={`relative min-h-[90vh] flex items-center justify-center overflow-hidden transition-colors duration-500 py-16 lg:py-20 ${t.sectionBg}`}
    >
      {/* Background glows */}
      <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] rounded-full blur-3xl pointer-events-none -z-10 transition-colors duration-500 ${t.blobMain}`} />
      <div className={`absolute bottom-10 right-10 w-[300px] h-[300px] rounded-full blur-2xl pointer-events-none -z-10 transition-colors duration-500 ${t.blobSmall}`} />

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
                className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold shadow-sm border transition-all duration-500 ${t.pill}`}
              >
                <HiSparkles className={`w-4 h-4 animate-spin ${t.secondaryText}`} style={{ animationDuration: '4s' }} />
                <span>ROI-Driven Digital Marketing</span>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-2">
              <p className={`text-base sm:text-lg font-bold tracking-wide transition-colors duration-500 ${t.secondaryText}`}>
                Hey there, I am
              </p>
              <h1
                className={`text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1] transition-colors duration-500 ${t.mainText}`}
              >
                Sourabh{' '}
                <span className={t.accentText}>
                  Sharma
                </span>
              </h1>
              <p className={`text-xl sm:text-2xl font-extrabold transition-colors duration-500 ${t.secondaryText}`}>
                Digital Marketing Expert & Growth Strategist
              </p>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className={`text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-medium transition-colors duration-500 ${t.secondaryText}`}
            >
              I help businesses and high-growth brands scale with high-converting Meta & Google Ads, organic SEO rankings, and ROI-focused sales funnels.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              {/* Primary button (only solid teal button) */}
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 shadow-lg hover:shadow-xl hover:brightness-110 ${t.primaryBtn}`}
              >
                <span>Let's Connect</span>
                <FaArrowRight className="w-4 h-4" />
              </motion.a>

              {/* Secondary button (outline) */}
              <motion.a
                href="#projects"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base border transition-all duration-300 ${t.outlineBtn}`}
              >
                <span>View Case Studies</span>
              </motion.a>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap justify-center lg:justify-start gap-6 pt-4 text-xs sm:text-sm font-semibold"
            >
              <div className={`flex items-center gap-1.5 transition-colors duration-500 ${t.secondaryText}`}>
                <FaCheckCircle className={`w-4 h-4 ${t.mainText}`} />
                <span>SEO & Paid Ads</span>
              </div>
              <div className={`flex items-center gap-1.5 transition-colors duration-500 ${t.secondaryText}`}>
                <FaCheckCircle className={`w-4 h-4 ${t.mainText}`} />
                <span>Lead Generation</span>
              </div>
              <div className={`flex items-center gap-1.5 transition-colors duration-500 ${t.secondaryText}`}>
                <FaCheckCircle className={`w-4 h-4 ${t.mainText}`} />
                <span>High ROAS Campaigns</span>
              </div>
            </motion.div>
          </div>

          {/* ✅ Right Side - Image */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Teal glow circle behind the photo */}
            <div className={`absolute inset-0 max-w-[360px] max-h-[440px] mx-auto rounded-full filter blur-3xl opacity-25 animate-pulse pointer-events-none transition-colors duration-500 ${t.photoGlow}`} />

            {/* ✅ Image Card */}
            <div
              className={`relative w-full max-w-[340px] sm:max-w-[370px] aspect-[4/5] rounded-[2rem] p-3 border shadow-2xl transition-all duration-500 ${t.photoCard}`}
            >
              {/* ✅ Yahan apni image lagayein */}
              <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden">
                <img 
                  src={profileImage} 
                  alt="Sourabh Sharma"
                  className="w-full h-full object-cover rounded-[1.5rem]"
                />
                {/* Optional: Overlay gradient */}
                <div className={`absolute inset-0 rounded-[1.5rem] ${t.photoOverlay}`} />
              </div>
            </div>

            {/* Floating Badge 1 - Top Left */}
            <motion.div
              variants={floatingBadgeVariants}
              animate="animate"
              className={`absolute -top-4 -left-4 sm:-left-6 flex items-center gap-3 p-3 rounded-2xl shadow-xl border backdrop-blur-md z-20 transition-all duration-500 ${t.badgeCard}`}
            >
              <div className={`p-2.5 rounded-xl transition-colors duration-500 ${t.badgeIcon}`}>
                <FaBullhorn className="w-4 h-4" />
              </div>
              <div className="pr-1">
                <p className={`text-[10px] font-bold uppercase transition-colors duration-500 ${t.secondaryText}`}>
                  Active Campaign
                </p>
                <p className={`text-xs sm:text-sm font-extrabold transition-colors duration-500 ${t.mainText}`}>
                  Running Now
                </p>
              </div>
            </motion.div>

            {/* Floating Badge 2 - Bottom Right */}
            <motion.div
              variants={floatingBadgeVariants}
              animate="animate"
              style={{ animationDelay: '1.8s' }}
              className={`absolute -bottom-4 -right-2 sm:-right-4 flex items-center gap-3 p-3 rounded-2xl shadow-xl border backdrop-blur-md z-20 transition-all duration-500 ${t.badgeCard}`}
            >
              <div className={`p-2.5 rounded-xl transition-colors duration-500 ${t.badgeIcon}`}>
                <FaRocket className="w-4 h-4" />
              </div>
              <div className="pr-1">
                <p className={`text-[10px] font-bold uppercase transition-colors duration-500 ${t.secondaryText}`}>
                  Growth Rate
                </p>
                <p className={`text-xs sm:text-sm font-extrabold ${t.accentText}`}>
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