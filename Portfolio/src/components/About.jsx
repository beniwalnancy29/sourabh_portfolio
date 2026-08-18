import React from 'react'
import { motion } from 'framer-motion'
import { 
  FaHashtag, 
  FaChartLine, 
  FaBullhorn, 
  FaUsers, 
  FaAward, 
  FaRocket, 
  FaBolt, 
  FaSearchDollar,
  FaShareAlt,
  FaArrowRight
} from 'react-icons/fa'
import { HiSparkles, HiTrendingUp } from 'react-icons/hi'
import { useTheme } from '../context/ThemeContext'

export default function About() {
  const { isDarkMode } = useTheme()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const pillars = [
    {
      icon: FaHashtag,
      title: 'Viral SMO Strategy',
      desc: 'Algorithm hacking & hashtag architecture for organic reach.',
      gradient: isDarkMode ? 'from-indigo-600 to-purple-600' : 'from-indigo-500 to-purple-500',
      badge: 'Organic Scale',
    },
    {
      icon: FaBullhorn,
      title: 'Performance Ads',
      desc: 'Meta & Google Ads targeted for maximum ROI & conversions.',
      gradient: isDarkMode ? 'from-purple-600 to-pink-600' : 'from-purple-500 to-pink-500',
      badge: 'Paid Growth',
    },
    {
      icon: FaUsers,
      title: 'Community Building',
      desc: 'Turning passive followers into loyal brand advocates.',
      gradient: isDarkMode ? 'from-pink-600 to-indigo-600' : 'from-pink-500 to-indigo-500',
      badge: 'Engagement',
    },
    {
      icon: HiTrendingUp,
      title: 'Conversion Funnels',
      desc: 'High-intent lead generation & conversion rate optimization.',
      gradient: isDarkMode ? 'from-indigo-500 to-purple-700' : 'from-indigo-600 to-purple-600',
      badge: 'Revenue',
    },
  ]

  const stats = [
    { number: '3+', label: 'Years Exp.', icon: FaAward, color: isDarkMode ? 'text-indigo-400' : 'text-indigo-600' },
    { number: '150+', label: 'Campaigns', icon: FaRocket, color: isDarkMode ? 'text-purple-400' : 'text-purple-600' },
    { number: '5M+', label: 'Impressions', icon: FaShareAlt, color: isDarkMode ? 'text-pink-400' : 'text-pink-600' },
    { number: '4.8x', label: 'Avg. ROAS', icon: FaBolt, color: isDarkMode ? 'text-amber-400' : 'text-amber-500' },
  ]

  return (
    <section
      id="about"
      className={`relative py-20 lg:py-28 overflow-hidden transition-colors duration-500 ${
        isDarkMode ? 'bg-slate-950' : 'bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50'
      }`}
    >
      <div className={`absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full blur-3xl pointer-events-none -z-10 transition-colors duration-500 ${
        isDarkMode 
          ? 'bg-gradient-to-r from-indigo-600/20 via-purple-700/20 to-pink-600/20' 
          : 'bg-gradient-to-r from-indigo-300/30 via-purple-200/20 to-pink-200/30'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="space-y-16"
        >
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <motion.div variants={cardVariants} className="inline-block">
              <div
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-sm border transition-all duration-500 ${
                  isDarkMode
                    ? 'bg-slate-800/80 border-slate-700 text-indigo-300'
                    : 'bg-white border-indigo-200 text-indigo-700 shadow-indigo-100/50'
                }`}
              >
                <HiSparkles className={`w-4 h-4 animate-spin ${
                  isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
                }`} style={{ animationDuration: '4s' }} />
                <span>Growth Architect</span>
              </div>
            </motion.div>

            <motion.h2
              variants={cardVariants}
              className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight transition-colors duration-500 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Transforming Attention Into{' '}
              <span className={`bg-gradient-to-r ${
                isDarkMode 
                  ? 'from-indigo-400 via-purple-400 to-pink-400' 
                  : 'from-indigo-600 via-purple-600 to-pink-600'
              } bg-clip-text text-transparent`}>
                Measurable Revenue
              </span>
            </motion.h2>

            <motion.p
              variants={cardVariants}
              className={`text-sm sm:text-base font-medium max-w-lg mx-auto transition-colors duration-500 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              Data-backed marketing and social media optimization designed to build brand authority and scale customer acquisition.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((item, index) => {
              const IconComponent = item.icon
              return (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                  className={`relative p-6 sm:p-7 rounded-3xl border backdrop-blur-xl transition-all duration-300 group ${
                    isDarkMode
                      ? 'bg-slate-900/80 border-slate-700 hover:border-indigo-500 shadow-lg shadow-slate-900/30'
                      : 'bg-white border-indigo-200/80 shadow-md hover:shadow-xl hover:border-indigo-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${item.gradient} text-white shadow-md shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full transition-colors duration-500 ${
                        isDarkMode
                          ? 'bg-slate-800 text-indigo-300'
                          : 'bg-indigo-100 text-indigo-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3
                    className={`text-lg font-black mb-2 transition-colors duration-300 ${
                      isDarkMode ? 'text-white group-hover:text-indigo-400' : 'text-slate-900 group-hover:text-indigo-600'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm font-medium leading-relaxed transition-colors duration-500 ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-500'
                    }`}
                  >
                    {item.desc}
                  </p>

                  <div className={`mt-5 w-8 h-1 rounded-full transition-all duration-300 ${
                    isDarkMode 
                      ? 'bg-slate-700 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-indigo-500 group-hover:to-purple-500' 
                      : 'bg-indigo-200 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-indigo-500 group-hover:to-purple-500'
                  }`} />
                </motion.div>
              )
            })}
          </div>

          <motion.div
            variants={cardVariants}
            className={`grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 p-6 sm:p-8 rounded-3xl border shadow-xl transition-colors duration-500 ${
              isDarkMode
                ? 'bg-slate-900/80 border-slate-700 shadow-slate-900/50'
                : 'bg-white border-indigo-200/90 shadow-indigo-200/60'
            }`}
          >
            {stats.map((stat, index) => {
              const StatIcon = stat.icon
              return (
                <div
                  key={index}
                  className="flex items-center gap-3.5 sm:gap-4 p-2 sm:p-3 justify-center lg:justify-start"
                >
                  <div
                    className={`p-3 rounded-2xl transition-colors duration-500 ${
                      isDarkMode ? 'bg-slate-800 shadow-sm' : 'bg-indigo-50 shadow-inner'
                    }`}
                  >
                    <StatIcon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div>
                    <h4
                      className={`text-xl sm:text-2xl font-black transition-colors duration-500 ${
                        isDarkMode ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {stat.number}
                    </h4>
                    <p
                      className={`text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors duration-500 ${
                        isDarkMode ? 'text-slate-500' : 'text-slate-400'
                      }`}
                    >
                      {stat.label}
                    </p>
                  </div>
                </div>
              )
            })}
          </motion.div>

          <motion.div variants={cardVariants} className="text-center pt-2">
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}