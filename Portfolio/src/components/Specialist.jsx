import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaHashtag, 
  FaInstagram, 
  FaLinkedinIn, 
  FaYoutube, 
  FaFacebookF, 
  FaChartLine, 
  FaSearch, 
  FaFire, 
  FaUserCheck, 
  FaBolt,
  FaCheckCircle,
  FaArrowRight
} from 'react-icons/fa'
import { HiSparkles, HiLightningBolt } from 'react-icons/hi'
import { RiShareForwardFill } from 'react-icons/ri'
import { useTheme } from '../context/ThemeContext'

export default function Specialist() {
  const { isDarkMode } = useTheme()
  const [activePlatform, setActivePlatform] = useState(0)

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

  // SMO 4-Step Growth Blueprint
  const smoStrategies = [
    {
      step: '01',
      title: 'Profile SEO & Bio Engineering',
      desc: 'Optimizing handles, searchable keywords in bio, aesthetic grid layout, and smart high-converting link-in-bio funnels.',
      icon: FaSearch,
      highlight: 'Discoverability',
    },
    {
      step: '02',
      title: 'Algorithm & Trend Hacking',
      desc: 'Leveraging trending audio cues, hook timing, retention triggers, and native platform features to hack the feed algorithm.',
      icon: FaFire,
      highlight: 'Viral Reach',
    },
    {
      step: '03',
      title: 'Hashtag & Keyword Architecture',
      desc: 'Developing tiered hashtag clusters (Niche, Industry, Broad) combined with in-caption SEO to dominate explore tabs.',
      icon: FaHashtag,
      highlight: 'Search Ranking',
    },
    {
      step: '04',
      title: 'Audience Engagement Loops',
      desc: 'Implementing 2-way engagement strategies, comment seeding, and community polls that boost feed distribution ranking.',
      icon: FaUserCheck,
      highlight: 'Retention',
    },
  ]

  // Platform Specific SMO Specializations
  const platforms = [
    {
      name: 'Instagram SMO',
      icon: FaInstagram,
      color: isDarkMode ? 'from-indigo-600 to-purple-600' : 'from-pink-600 to-purple-600',
      badge: 'Visual & Reels SEO',
      focus: 'Reels Retention, Profile Keyword Search, Story Engagement Funnels, Grid Aesthetics.',
      kpi: '+220% Explore Feed Reach',
    },
    {
      name: 'LinkedIn SMO',
      icon: FaLinkedinIn,
      color: isDarkMode ? 'from-purple-600 to-pink-600' : 'from-indigo-600 to-pink-600',
      badge: 'B2B Thought Leadership',
      focus: 'Creator Mode Optimization, Carousel Dwell-Time, Executive Branding, InMail Hooks.',
      kpi: '4.5x Profile Inbound Leads',
    },
    {
      name: 'YouTube SMO',
      icon: FaYoutube,
      color: isDarkMode ? 'from-pink-600 to-indigo-600' : 'from-purple-600 to-indigo-600',
      badge: 'Video Search & Shorts',
      focus: 'Shorts Hook Optimization, High-CTR Thumbnail Strategy, Tag/Description Search Indexing.',
      kpi: '3.8x Organic Watch Hours',
    },
    {
      name: 'Facebook SMO',
      icon: FaFacebookF,
      color: isDarkMode ? 'from-indigo-500 to-purple-700' : 'from-indigo-500 to-purple-600',
      badge: 'Viral Groups & Pages',
      focus: 'Page Authority Scoring, Community Group Funneling, Viral Video Share Triggers.',
      kpi: '+180% Organic Post Shares',
    },
  ]

  return (
    <section
      id="specialist"
      className={`relative py-20 lg:py-28 overflow-hidden transition-colors duration-500 ${
        isDarkMode ? 'bg-slate-950' : 'bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50'
      }`}
    >
      {/* Background Ambient Glows */}
      <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full blur-3xl pointer-events-none -z-10 transition-colors duration-500 ${
        isDarkMode 
          ? 'bg-gradient-to-r from-indigo-600/20 via-purple-700/20 to-pink-600/20' 
          : 'bg-gradient-to-r from-indigo-300/25 via-purple-300/30 to-pink-200/25'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="space-y-16"
        >
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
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
                <span>Social Media Optimization (SMO) Dedicated</span>
              </div>
            </motion.div>

            <motion.h2
              variants={cardVariants}
              className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight transition-colors duration-500 ${
                isDarkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Mastering Social Algorithms for{' '}
              <span className={`bg-gradient-to-r ${
                isDarkMode 
                  ? 'from-indigo-400 via-purple-400 to-pink-400' 
                  : 'from-indigo-600 via-purple-600 to-pink-600'
              } bg-clip-text text-transparent`}>
                Explosive Organic Growth
              </span>
            </motion.h2>

            <motion.p
              variants={cardVariants}
              className={`text-sm sm:text-base font-medium max-w-xl mx-auto transition-colors duration-500 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}
            >
              SMO isn't just about posting daily. It's about data-driven profile indexing, keyword-rich metadata, audience retention hacking, and viral distribution.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {smoStrategies.map((item, index) => {
              const IconComp = item.icon
              return (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                  className={`relative p-6 sm:p-7 rounded-3xl border backdrop-blur-xl transition-all duration-300 group flex flex-col justify-between ${
                    isDarkMode
                      ? 'bg-slate-900/80 border-slate-700 hover:border-indigo-500 shadow-lg shadow-slate-900/30'
                      : 'bg-white border-indigo-200/80 shadow-md hover:shadow-xl hover:border-indigo-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${
                        isDarkMode 
                          ? 'from-indigo-600 to-purple-600' 
                          : 'from-indigo-500 to-purple-500'
                      } text-white shadow-md shadow-indigo-500/20 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className={`text-xl font-black transition-colors ${
                        isDarkMode ? 'text-slate-700 group-hover:text-indigo-400' : 'text-indigo-200 group-hover:text-indigo-600'
                      }`}>
                        {item.step}
                      </span>
                    </div>

                    <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full inline-block mb-2 transition-colors duration-500 ${
                      isDarkMode ? 'bg-slate-800 text-indigo-300' : 'bg-indigo-100 text-indigo-700'
                    }`}>
                      {item.highlight}
                    </span>

                    <h3
                      className={`text-base sm:text-lg font-black mb-2 transition-colors duration-300 ${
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
                  </div>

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
            className={`p-6 sm:p-10 rounded-3xl border shadow-xl transition-colors duration-500 ${
              isDarkMode
                ? 'bg-slate-900/80 border-slate-700 shadow-slate-900/50'
                : 'bg-white border-indigo-200/90 shadow-indigo-200/80'
            }`}
          >
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              
              <div className="w-full lg:w-5/12 space-y-3">
                <div className="mb-4">
                  <span className={`text-xs font-bold uppercase tracking-wider transition-colors duration-500 ${
                    isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
                  }`}>Targeted Frameworks</span>
                  <h3 className={`text-xl sm:text-2xl font-black transition-colors duration-500 ${
                    isDarkMode ? 'text-white' : 'text-slate-900'
                  }`}>Platform-Tailored SMO</h3>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {platforms.map((p, idx) => {
                    const PlatformIcon = p.icon
                    const isSelected = activePlatform === idx
                    return (
                      <button
                        key={idx}
                        onClick={() => setActivePlatform(idx)}
                        className={`flex items-center gap-2.5 p-3 sm:p-3.5 rounded-2xl border text-left font-bold text-xs sm:text-sm transition-all duration-300 ${
                          isSelected
                            ? isDarkMode
                              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-indigo-600 shadow-lg shadow-indigo-700/30 scale-[1.02]'
                              : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-indigo-600 shadow-lg shadow-indigo-500/30 scale-[1.02]'
                            : isDarkMode
                              ? 'bg-slate-800/50 border-slate-700 text-slate-300 hover:bg-slate-700'
                              : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100'
                        }`}
                      >
                        <PlatformIcon className={`w-4 h-4 ${
                          isSelected 
                            ? 'text-white' 
                            : isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
                        }`} />
                        <span>{p.name.split(' ')[0]}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div className="w-full lg:w-7/12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePlatform}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className={`p-6 sm:p-8 rounded-2xl border transition-colors duration-500 ${
                      isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-indigo-50 border-indigo-200'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br ${platforms[activePlatform].color} text-white shadow-md`}
                        >
                          {React.createElement(platforms[activePlatform].icon, { className: 'w-5 h-5' })}
                        </div>
                        <div>
                          <h4 className={`text-lg font-black transition-colors duration-500 ${
                            isDarkMode ? 'text-white' : 'text-slate-900'
                          }`}>
                            {platforms[activePlatform].name}
                          </h4>
                          <span className={`text-xs font-bold transition-colors duration-500 ${
                            isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
                          }`}>
                            {platforms[activePlatform].badge}
                          </span>
                        </div>
                      </div>

                      <span className={`text-xs font-extrabold px-3 py-1.5 rounded-xl flex items-center gap-1 transition-colors duration-500 ${
                        isDarkMode 
                          ? 'bg-slate-800 text-indigo-300 border border-slate-700' 
                          : 'bg-indigo-100 text-indigo-700 border border-indigo-200'
                      }`}>
                        <HiLightningBolt className={`w-3.5 h-3.5 ${
                          isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
                        }`} />
                        {platforms[activePlatform].kpi}
                      </span>
                    </div>

                    <p className={`text-xs sm:text-sm font-medium leading-relaxed mb-6 transition-colors duration-500 ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      <strong className={isDarkMode ? 'text-white' : 'text-slate-900'}>Key Focus:</strong> {platforms[activePlatform].focus}
                    </p>

                    <div className={`grid grid-cols-2 gap-3 text-xs font-bold transition-colors duration-500 ${
                      isDarkMode ? 'text-slate-300' : 'text-slate-700'
                    }`}>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className={isDarkMode ? 'text-indigo-400' : 'text-indigo-600'} />
                        <span>Search Intent Optimization</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className={isDarkMode ? 'text-indigo-400' : 'text-indigo-600'} />
                        <span>Hashtag Clustering</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className={isDarkMode ? 'text-indigo-400' : 'text-indigo-600'} />
                        <span>Dwell-Time Content Structuring</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className={isDarkMode ? 'text-indigo-400' : 'text-indigo-600'} />
                        <span>Conversion-Focused Bios</span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}