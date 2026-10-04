import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaInstagram, FaFacebook, FaLinkedin, FaDownload, FaSun, FaMoon } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const { isDarkMode, toggleTheme } = useTheme()
  const [isHovered, setIsHovered] = useState(false)

  // Color palette
  // Dark : bg #121212 | card #1C1C1C | text #FAF3E0 | secondary #A0A0A0 | accent #2EC4B6 | button text #121212
  // Light: bg #FAF3E0 | card #FFFFFF | text #121212 | secondary #5F6368 | accent #0F9D8F | button text #FFFFFF | border #E5E7EB
  const t = isDarkMode
    ? {
        navBg: 'bg-[#121212]/90 border-b border-[#FAF3E0]/10',
        card: 'bg-[#1C1C1C] border border-[#FAF3E0]/10',
        cardHover: 'hover:bg-[#262626]',
        mainText: 'text-[#FAF3E0]',
        secondaryText: 'text-[#A0A0A0]',
        accentBg: 'bg-[#2EC4B6]',
        accentBgSoft: 'bg-[#2EC4B6]/70',
        accentLine: 'bg-[#2EC4B6]/30',
        accentTextHover: 'group-hover:text-[#2EC4B6]',
        socialHover: 'group-hover:bg-[#2EC4B6] group-hover:text-[#121212]',
        accentText: 'text-[#2EC4B6]',
        btnText: 'text-[#121212]',
        logoShadow: 'shadow-[#2EC4B6]/30 group-hover:shadow-[#2EC4B6]/50',
        tooltip: 'bg-[#1C1C1C] text-[#FAF3E0] border border-[#FAF3E0]/10',
        divider: 'bg-[#FAF3E0]/15',
        glow: 'rgba(46, 196, 182, 0.4)',
      }
    : {
        navBg: 'bg-[#FAF3E0]/90 border-b border-[#E5E7EB]',
        card: 'bg-[#FFFFFF] border border-[#E5E7EB]',
        cardHover: 'hover:bg-[#F8F9FA]',
        mainText: 'text-[#121212]',
        secondaryText: 'text-[#5F6368]',
        accentBg: 'bg-[#0F9D8F]',
        accentBgSoft: 'bg-[#0F9D8F]/70',
        accentLine: 'bg-[#0F9D8F]/30',
        accentTextHover: 'group-hover:text-[#0F9D8F]',
        socialHover: 'group-hover:bg-[#0F9D8F] group-hover:text-[#FFFFFF]',
        accentText: 'text-[#0F9D8F]',
        btnText: 'text-[#FFFFFF]',
        logoShadow: 'shadow-[#0F9D8F]/30 group-hover:shadow-[#0F9D8F]/50',
        tooltip: 'bg-[#121212] text-[#FFFFFF]',
        divider: 'bg-[#E5E7EB]',
        glow: 'rgba(15, 157, 143, 0.4)',
      }

  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const logoContainerVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  }

  const socialIconVariants = {
    hidden: { opacity: 0, scale: 0, rotate: -180 },
    visible: (index) => ({
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.6,
        delay: 0.3 + index * 0.12,
        type: 'spring',
        stiffness: 100,
      },
    }),
    hover: {
      y: -6,
      scale: 1.15,
      transition: { duration: 0.2 },
    },
  }

  const buttonVariants = {
    hidden: { opacity: 0, x: 30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.7, delay: 0.4 },
    },
    hover: {
      scale: 1.04,
      boxShadow: `0 12px 25px ${t.glow}`,
      transition: { duration: 0.3 },
    },
    tap: {
      scale: 0.96,
    },
  }

  const socialIcons = [
    { 
      icon: FaInstagram, 
      link: 'https://www.instagram.com/sourabhsharma.1/', 
      label: 'Instagram',
      shadowColor: t.glow
    },
    { 
      icon: FaFacebook, 
      link: 'https://www.facebook.com/share/19JbSCGqrr/', 
      label: 'Facebook',
      shadowColor: t.glow
    },
    { 
      icon: FaLinkedin, 
      link: 'https://www.linkedin.com/in/sourabh-sharma-838b17384?utm_source=share_via&utm_content=profile&utm_medium=member_android', 
      label: 'LinkedIn',
      shadowColor: t.glow
    },
  ]

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className={`sticky top-0 z-50 backdrop-blur-xl transition-all duration-500 ${t.navBg} shadow-lg`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-4">
          
          <motion.div
            variants={logoContainerVariants}
            className="cursor-pointer flex-1 min-w-0"
          >
            <a href="#" className="inline-flex items-center gap-2.5 sm:gap-3.5 group max-w-full">
              <motion.div
                whileHover={{ scale: 1.08, rotate: 2 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className={`relative flex-shrink-0 flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-2xl transition-all duration-300 shadow-lg ${t.accentBg} ${t.btnText} ${t.logoShadow}`}
              >
                <svg
                  viewBox="0 0 100 100"
                  className="w-6 h-6 sm:w-8 sm:h-8 fill-current tracking-tighter"
                  aria-hidden="true"
                >
                  <text
                    x="24"
                    y="65"
                    fontSize="42"
                    fontWeight="900"
                    fontFamily="system-ui, sans-serif"
                    opacity="0.9"
                  >
                    S
                  </text>
                  <text
                    x="48"
                    y="72"
                    fontSize="42"
                    fontWeight="900"
                    fontFamily="system-ui, sans-serif"
                    opacity="0.45"
                  >
                    S
                  </text>
                  <circle cx="82" cy="70" r="5" fill="currentColor" />
                </svg>
              </motion.div>

              <motion.div 
                className="relative overflow-hidden py-1 hidden sm:block min-w-0"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full animate-ping absolute ${t.accentBgSoft}`} />
                  <span className={`h-2.5 w-2.5 flex-shrink-0 rounded-full relative ${t.accentBg}`} />
                  
                  <motion.span 
                    className={`truncate text-sm md:text-base font-extrabold tracking-tight transition-colors duration-500 ${t.mainText} ${t.accentTextHover}`}
                    whileHover={{ x: 3 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    Digital Marketing Expert
                  </motion.span>
                </div>

                <motion.div
                  className={`h-[2px] rounded-full mt-0.5 transition-all duration-300 ${t.accentBg}`}
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </a>
          </motion.div>

          <motion.div
            className="flex flex-shrink-0 items-center gap-1.5 sm:gap-2 md:gap-4 lg:gap-6"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.08,
                  delayChildren: 0.2,
                },
              },
            }}
          >
            <motion.button
              custom={-1}
              variants={socialIconVariants}
              whileHover="hover"
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="relative group"
              aria-label="Toggle Theme"
            >
              <motion.div
                className={`p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl transition-all duration-300 ${t.card} ${t.cardHover}`}
              >
                {isDarkMode ? (
                  <FaSun className={`w-4 h-4 sm:w-5 sm:h-5 ${t.accentText}`} />
                ) : (
                  <FaMoon className={`w-4 h-4 sm:w-5 sm:h-5 ${t.secondaryText}`} />
                )}
              </motion.div>
              <motion.div
                className={`hidden sm:block absolute -top-10 left-1/2 transform -translate-x-1/2 px-2 py-1 text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${t.tooltip}`}
              >
                {isDarkMode ? 'Light Mode' : 'Dark Mode'}
              </motion.div>
            </motion.button>

            {socialIcons.map((social, index) => {
              const IconComponent = social.icon
              return (
                <motion.a
                  key={index}
                  href={social.link}
                  title={social.label}
                  custom={index}
                  variants={socialIconVariants}
                  whileHover="hover"
                  whileTap={{ scale: 0.9 }}
                  className="relative group"
                >
                  <motion.div
                    className={`p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl ${t.card} ${t.mainText} shadow-md transition-all duration-300 hover:shadow-lg ${t.socialHover}`}
                    whileHover={{
                      boxShadow: `0 10px 25px ${social.shadowColor}`,
                    }}
                  >
                    <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                  </motion.div>
                  <motion.div
                    className={`hidden sm:block absolute -top-10 left-1/2 transform -translate-x-1/2 px-2 py-1 text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${t.tooltip}`}
                  >
                    {social.label}
                  </motion.div>
                </motion.a>
              )
            })}

            <motion.div
              className={`h-8 w-px hidden md:block transition-colors duration-500 ${t.divider}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            />

            <motion.a
              href="https://res.cloudinary.com/djxm6sk2w/image/upload/v1791105713/WhatsApp_Image_2026-10-04_at_1.51.13_PM_bdsv1k.jpg"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className={`relative flex items-center gap-1.5 px-2.5 sm:px-4 lg:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl font-bold text-xs sm:text-sm whitespace-nowrap shadow-md hover:shadow-lg hover:brightness-110 transition-all duration-300 group overflow-hidden ${t.accentBg} ${t.btnText}`}
            >
              <div className="relative flex items-center gap-1.5 sm:gap-2 z-10">
                <motion.div
                  animate={{ y: isHovered ? -3 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <FaDownload className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </motion.div>
                <span className="hidden sm:inline">Download Resume</span>
                <span className="sm:hidden">Resume</span>
              </div>
            </motion.a>
          </motion.div>
        </div>

        <motion.div
          className={`absolute top-0 left-0 right-0 h-px transition-colors duration-500 ${t.accentLine}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
        
        <motion.div
          className={`absolute bottom-0 left-0 h-[2px] transition-all duration-500 ${t.accentBg}`}
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.2, delay: 0.6 }}
        />
      </div>
    </motion.nav>
  )
}