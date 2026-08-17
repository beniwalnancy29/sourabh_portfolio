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

export default function Specialist({ isDarkMode = false }) {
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
      color: 'from-pink-500 to-rose-600',
      badge: 'Visual & Reels SEO',
      focus: 'Reels Retention, Profile Keyword Search, Story Engagement Funnels, Grid Aesthetics.',
      kpi: '+220% Explore Feed Reach',
    },
    {
      name: 'LinkedIn SMO',
      icon: FaLinkedinIn,
      color: 'from-sky-600 to-blue-700',
      badge: 'B2B Thought Leadership',
      focus: 'Creator Mode Optimization, Carousel Dwell-Time, Executive Branding, InMail Hooks.',
      kpi: '4.5x Profile Inbound Leads',
    },
    {
      name: 'YouTube SMO',
      icon: FaYoutube,
      color: 'from-red-500 to-rose-700',
      badge: 'Video Search & Shorts',
      focus: 'Shorts Hook Optimization, High-CTR Thumbnail Strategy, Tag/Description Search Indexing.',
      kpi: '3.8x Organic Watch Hours',
    },
    {
      name: 'Facebook SMO',
      icon: FaFacebookF,
      color: 'from-blue-600 to-indigo-600',
      badge: 'Viral Groups & Pages',
      focus: 'Page Authority Scoring, Community Group Funneling, Viral Video Share Triggers.',
      kpi: '+180% Organic Post Shares',
    },
  ]

  return (
    <section
      id="specialist"
      className={`relative py-20 lg:py-28 overflow-hidden transition-colors duration-500 ${
        isDarkMode ? 'bg-sky-100/40' : 'bg-slate-50/60'
      }`}
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-r from-sky-300/25 via-cyan-200/30 to-indigo-200/25 rounded-full blur-3xl pointer-events-none -z-10" />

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
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-sm border transition-all ${
                  isDarkMode
                    ? 'bg-white/90 border-sky-300 text-sky-900 shadow-sky-200/50'
                    : 'bg-white border-sky-200 text-sky-700 shadow-slate-200/60'
                }`}
              >
                <HiSparkles className="text-sky-500 w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
                <span>Social Media Optimization (SMO) Dedicated</span>
              </div>
            </motion.div>

            <motion.h2
              variants={cardVariants}
              className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight transition-colors duration-500 ${
                isDarkMode ? 'text-sky-950' : 'text-slate-900'
              }`}
            >
              Mastering Social Algorithms for{' '}
              <span className="bg-gradient-to-r from-sky-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Explosive Organic Growth
              </span>
            </motion.h2>

            <motion.p
              variants={cardVariants}
              className={`text-sm sm:text-base font-medium max-w-xl mx-auto transition-colors duration-500 ${
                isDarkMode ? 'text-sky-900/80' : 'text-slate-600'
              }`}
            >
              SMO isn't just about posting daily. It's about data-driven profile indexing, keyword-rich metadata, audience retention hacking, and viral distribution.
            </motion.p>
          </div>

          {/* 4-Step SMO Blueprint Grid */}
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
                      ? 'bg-white/80 border-sky-200/90 shadow-lg shadow-sky-200/30 hover:border-sky-400'
                      : 'bg-white border-slate-200/80 shadow-md hover:shadow-xl hover:border-sky-300'
                  }`}
                >
                  <div>
                    {/* Top Step + Icon */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-md shadow-sky-500/20 group-hover:scale-110 transition-transform duration-300">
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-xl font-black text-slate-300 group-hover:text-sky-500 transition-colors">
                        {item.step}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full inline-block mb-2 ${
                        isDarkMode ? 'bg-sky-100 text-sky-800' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {item.highlight}
                    </span>

                    <h3
                      className={`text-base sm:text-lg font-black mb-2 transition-colors duration-300 ${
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
                  </div>

                  <div className="mt-5 w-8 h-1 rounded-full bg-slate-200 group-hover:w-full group-hover:bg-gradient-to-r group-hover:from-sky-500 group-hover:to-blue-600 transition-all duration-300" />
                </motion.div>
              )
            })}
          </div>

          {/* Interactive Platform Optimization Showcase */}
          <motion.div
            variants={cardVariants}
            className={`p-6 sm:p-10 rounded-3xl border shadow-xl ${
              isDarkMode
                ? 'bg-white/90 border-sky-300 shadow-sky-200/50'
                : 'bg-white border-slate-200/90 shadow-slate-200/80'
            }`}
          >
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              
              {/* Platform Selector Buttons */}
              <div className="w-full lg:w-5/12 space-y-3">
                <div className="mb-4">
                  <span className="text-xs font-bold text-sky-600 uppercase tracking-wider">Targeted Frameworks</span>
                  <h3 className="text-xl sm:text-2xl font-black text-slate-900">Platform-Tailored SMO</h3>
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
                            ? 'bg-sky-600 text-white border-sky-600 shadow-md shadow-sky-500/30 scale-[1.02]'
                            : isDarkMode
                            ? 'bg-sky-50/80 border-sky-200 text-sky-900 hover:bg-sky-100'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <PlatformIcon className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-sky-600'}`} />
                        <span>{p.name.split(' ')[0]}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Dynamic Content Panel */}
              <div className="w-full lg:w-7/12">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePlatform}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className={`p-6 sm:p-8 rounded-2xl border ${
                      isDarkMode ? 'bg-sky-50/90 border-sky-200' : 'bg-slate-50 border-slate-200'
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
                          <h4 className="text-lg font-black text-slate-900">
                            {platforms[activePlatform].name}
                          </h4>
                          <span className="text-xs font-bold text-sky-600">
                            {platforms[activePlatform].badge}
                          </span>
                        </div>
                      </div>

                      <span className="text-xs font-extrabold px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                        <HiLightningBolt className="w-3.5 h-3.5 text-emerald-600" />
                        {platforms[activePlatform].kpi}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-medium text-slate-600 leading-relaxed mb-6">
                      <strong className="text-slate-800">Key Focus:</strong> {platforms[activePlatform].focus}
                    </p>

                    <div className="grid grid-cols-2 gap-3 text-xs font-bold text-slate-700">
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-sky-500 w-3.5 h-3.5" />
                        <span>Search Intent Optimization</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-sky-500 w-3.5 h-3.5" />
                        <span>Hashtag Clustering</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-sky-500 w-3.5 h-3.5" />
                        <span>Dwell-Time Content Structuring</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FaCheckCircle className="text-sky-500 w-3.5 h-3.5" />
                        <span>Conversion-Focused Bios</span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </motion.div>

          {/* Bottom Audit CTA */}
          <motion.div variants={cardVariants} className="text-center pt-2">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className={`inline-flex items-center gap-2.5 px-8 py-4 rounded-2xl font-bold text-sm text-white shadow-lg transition-all duration-300 ${
                isDarkMode
                  ? 'bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 shadow-sky-500/30'
                  : 'bg-slate-900 hover:bg-slate-800 shadow-slate-900/20'
              }`}
            >
              <span>Request a Free Social Media Audit</span>
              <FaArrowRight className="w-3.5 h-3.5" />
            </motion.a>
          </motion.div>

        </motion.div>
      </div>
    </section>
  )
}