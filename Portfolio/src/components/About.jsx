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

export default function About({ isDarkMode = false }) {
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
      gradient: 'from-sky-500 to-cyan-500',
      badge: 'Organic Scale',
    },
    {
      icon: FaBullhorn,
      title: 'Performance Ads',
      desc: 'Meta & Google Ads targeted for maximum ROI & conversions.',
      gradient: 'from-blue-600 to-indigo-600',
      badge: 'Paid Growth',
    },
    {
      icon: FaUsers,
      title: 'Community Building',
      desc: 'Turning passive followers into loyal brand advocates.',
      gradient: 'from-indigo-500 to-violet-600',
      badge: 'Engagement',
    },
    {
      icon: HiTrendingUp,
      title: 'Conversion Funnels',
      desc: 'High-intent lead generation & conversion rate optimization.',
      gradient: 'from-cyan-500 to-blue-600',
      badge: 'Revenue',
    },
  ]

  const stats = [
    { number: '3+', label: 'Years Exp.', icon: FaAward, color: 'text-sky-500' },
    { number: '150+', label: 'Campaigns', icon: FaRocket, color: 'text-indigo-500' },
    { number: '5M+', label: 'Impressions', icon: FaShareAlt, color: 'text-cyan-500' },
    { number: '4.8x', label: 'Avg. ROAS', icon: FaBolt, color: 'text-amber-500' },
  ]

  return (
    <section
      id="about"
      className={`relative py-20 lg:py-28 overflow-hidden transition-colors duration-500 ${
        isDarkMode ? 'bg-sky-100/50' : 'bg-slate-50/70'
      }`}
    >
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-r from-sky-300/30 via-indigo-200/20 to-cyan-200/30 rounded-full blur-3xl pointer-events-none -z-10" />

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
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-sm border transition-all ${
                  isDarkMode
                    ? 'bg-white/80 border-sky-300 text-sky-900 shadow-sky-200/50'
                    : 'bg-white border-sky-200 text-sky-700 shadow-slate-200/60'
                }`}
              >
                <HiSparkles className="text-sky-500 w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
                <span>Growth Architect & SMO Specialist</span>
              </div>
            </motion.div>

            <motion.h2
              variants={cardVariants}
              className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight transition-colors duration-500 ${
                isDarkMode ? 'text-sky-950' : 'text-slate-900'
              }`}
            >
              Transforming Attention Into{' '}
              <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Measurable Revenue
              </span>
            </motion.h2>

            <motion.p
              variants={cardVariants}
              className={`text-sm sm:text-base font-medium max-w-lg mx-auto transition-colors duration-500 ${
                isDarkMode ? 'text-sky-900/80' : 'text-slate-600'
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
                      ? 'bg-white/80 border-sky-200/90 shadow-lg shadow-sky-200/30 hover:border-sky-400'
                      : 'bg-white border-slate-200/80 shadow-md hover:shadow-xl hover:border-sky-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${item.gradient} text-white shadow-md shadow-sky-500/20 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full ${
                        isDarkMode
                          ? 'bg-sky-100 text-sky-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3
                    className={`text-lg font-black mb-2 transition-colors duration-300 ${
                      isDarkMode ? 'text-sky-950 group-hover:text-sky-600' : 'text-slate-900 group-hover:text-sky-600'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm font-medium leading-relaxed ${
                      isDarkMode ? 'text-sky-900/70' : 'text-slate-500'
                    }`}
                  >
                    {item.desc}
                  </p>

                  <div className="mt-5 w-8 h-1 rounded-full bg-slate-200 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-sky-500 group-hover:to-indigo-500 transition-all duration-300" />
                </motion.div>
              )
            })}
          </div>

          <motion.div
            variants={cardVariants}
            className={`grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 p-6 sm:p-8 rounded-3xl border shadow-xl ${
              isDarkMode
                ? 'bg-sky-100/90 border-sky-300 shadow-sky-200/40'
                : 'bg-white border-slate-200/90 shadow-slate-200/60'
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
                    className={`p-3 rounded-2xl ${
                      isDarkMode ? 'bg-white shadow-sm' : 'bg-slate-50 shadow-inner'
                    }`}
                  >
                    <StatIcon className={`w-5 h-5 ${stat.color}`} />
                  </div>
                  <div>
                    <h4
                      className={`text-xl sm:text-2xl font-black ${
                        isDarkMode ? 'text-sky-950' : 'text-slate-900'
                      }`}
                    >
                      {stat.number}
                    </h4>
                    <p
                      className={`text-[11px] sm:text-xs font-bold uppercase tracking-wider ${
                        isDarkMode ? 'text-sky-800/70' : 'text-slate-400'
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
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl font-bold text-sm text-white shadow-lg transition-all duration-300 ${
                isDarkMode
                  ? 'bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 shadow-sky-500/30'
                  : 'bg-slate-900 hover:bg-slate-800 shadow-slate-900/20'
              }`}
            >
              <span>Explore Marketing Services</span>
              <FaArrowRight className="w-3.5 h-3.5" />
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}