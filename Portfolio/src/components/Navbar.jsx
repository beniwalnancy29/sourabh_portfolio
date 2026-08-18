import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { FaInstagram, FaFacebook, FaLinkedin, FaDownload, FaSun, FaMoon } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const { isDarkMode, toggleTheme } = useTheme()
  const [isHovered, setIsHovered] = useState(false)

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
      boxShadow: '0 12px 25px rgba(139, 92, 246, 0.35)',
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
      bgColor: isDarkMode ? 'bg-fuchsia-600' : 'bg-pink-600',
      textColor: 'text-white',
      shadowColor: isDarkMode ? 'rgba(192, 38, 211, 0.4)' : 'rgba(219, 39, 119, 0.4)'
    },
    { 
      icon: FaFacebook, 
      link: 'https://www.facebook.com/share/19JbSCGqrr/', 
      label: 'Facebook',
      bgColor: isDarkMode ? 'bg-blue-700' : 'bg-blue-600',
      textColor: 'text-white',
      shadowColor: isDarkMode ? 'rgba(29, 78, 216, 0.4)' : 'rgba(37, 99, 235, 0.4)'
    },
    { 
      icon: FaLinkedin, 
      link: 'https://www.linkedin.com/in/sourabh-sharma-838b17384?utm_source=share_via&utm_content=profile&utm_medium=member_android', 
      label: 'LinkedIn',
      bgColor: isDarkMode ? 'bg-cyan-700' : 'bg-blue-700',
      textColor: 'text-white',
      shadowColor: isDarkMode ? 'rgba(14, 116, 144, 0.4)' : 'rgba(29, 78, 216, 0.4)'
    },
  ]

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className={`sticky top-0 z-50 backdrop-blur-xl transition-all duration-500 ${
        isDarkMode 
          ? 'bg-slate-900/80 border-b border-slate-700/50' 
          : 'bg-white/80 border-b border-gray-100/50'
      } shadow-lg`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          <motion.div
            variants={logoContainerVariants}
            className="flex-shrink-0 cursor-pointer flex-1"
          >
            <a href="#" className="inline-flex items-center gap-3.5 group">
              <motion.div
                whileHover={{ scale: 1.08, rotate: 2 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                className={`relative flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-2xl transition-all duration-300 shadow-lg ${
                  isDarkMode 
                    ? 'bg-gradient-to-br from-indigo-600 to-purple-600 text-white shadow-indigo-500/30 group-hover:shadow-indigo-500/50' 
                    : 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-indigo-500/25 group-hover:shadow-purple-500/40'
                }`}
              >
                <svg
                  viewBox="0 0 100 100"
                  className="w-7 h-7 sm:w-8 sm:h-8 fill-current tracking-tighter"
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
                className="relative overflow-hidden py-1"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full animate-ping absolute ${
                    isDarkMode ? 'bg-indigo-400/70' : 'bg-indigo-400/70'
                  }`} />
                  <span className={`h-2.5 w-2.5 rounded-full relative ${
                    isDarkMode ? 'bg-indigo-500' : 'bg-indigo-500'
                  }`} />
                  
                  <motion.span 
                    className={`text-sm sm:text-base font-extrabold tracking-tight transition-colors duration-500 ${
                      isDarkMode 
                        ? 'text-white group-hover:text-indigo-300' 
                        : 'text-gray-800 group-hover:text-indigo-600'
                    }`}
                    whileHover={{ x: 3 }}
                    transition={{ type: 'spring', stiffness: 400 }}
                  >
                    Digital Marketing Expert
                  </motion.span>
                </div>

                <motion.div
                  className={`h-[2px] rounded-full mt-0.5 transition-all duration-300 ${
                    isDarkMode ? 'bg-indigo-500' : 'bg-indigo-500'
                  }`}
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.div>
            </a>
          </motion.div>

          <motion.div
            className="flex items-center gap-2 sm:gap-4 md:gap-6"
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
                className={`p-2 sm:p-2.5 rounded-xl transition-all duration-300 ${
                  isDarkMode 
                    ? 'bg-slate-800/80 text-amber-400 border border-slate-700 hover:bg-slate-700' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {isDarkMode ? (
                  <FaSun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
                ) : (
                  <FaMoon className="w-4 h-4 sm:w-5 sm:h-5" />
                )}
              </motion.div>
              <motion.div
                className={`absolute -top-10 left-1/2 transform -translate-x-1/2 px-2 py-1 text-white text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${
                  isDarkMode ? 'bg-slate-800' : 'bg-gray-800'
                }`}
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
                    className={`p-2 sm:p-2.5 rounded-xl ${social.bgColor} ${social.textColor} shadow-md transition-all duration-300 hover:shadow-lg`}
                    whileHover={{
                      boxShadow: `0 10px 25px ${social.shadowColor}`,
                    }}
                  >
                    <IconComponent className="w-4 h-4 sm:w-5 sm:h-5" />
                  </motion.div>
                  <motion.div
                    className={`absolute -top-10 left-1/2 transform -translate-x-1/2 px-2 py-1 text-white text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none ${
                      isDarkMode ? 'bg-slate-800' : 'bg-gray-800'
                    }`}
                  >
                    {social.label}
                  </motion.div>
                </motion.a>
              )
            })}

            <motion.div
              className={`h-8 w-px hidden sm:block transition-colors duration-500 ${
                isDarkMode ? 'bg-slate-700' : 'bg-gray-200'
              }`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            />

            <motion.a
              href="#resume"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className={`relative flex items-center gap-1.5 px-3.5 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all duration-300 group overflow-hidden ${
                isDarkMode
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700'
                  : 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:from-indigo-600 hover:to-purple-700'
              }`}
            >
              <div className="relative flex items-center gap-2 z-10">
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
          className={`absolute top-0 left-0 right-0 h-px transition-colors duration-500 ${
            isDarkMode ? 'bg-indigo-500/30' : 'bg-indigo-400/20'
          }`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        />
        
        <motion.div
          className={`absolute bottom-0 left-0 h-[2px] transition-all duration-500 ${
            isDarkMode ? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500' : 'bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'
          }`}
          initial={{ width: 0 }}
          animate={{ width: '100%' }}
          transition={{ duration: 1.2, delay: 0.6 }}
        />
      </div>
    </motion.nav>
  )
}