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

  // Specialist palette
  // Dark : section #121212 | cards #1A1A1A / border #262626 | heading #FAF3E0 | text #A0A0A0 | teal #2EC4B6 (icon boxes, hover, key numbers)
  // Light: section #F8F9FA | cards #FFFFFF / border #E5E7EB | heading #121212 | text #5F6368 | teal #0F9D8F
  const t = isDarkMode
    ? {
        sectionBg: 'bg-[#121212]',
        blob: 'bg-[#2EC4B6]/5',
        label: 'text-[#2EC4B6]',
        heading: 'text-[#FAF3E0]',
        subtext: 'text-[#A0A0A0]',
        card: 'bg-[#1A1A1A] border-[#262626] shadow-lg shadow-black/30 hover:border-[#2EC4B6] hover:shadow-[0_10px_40px_rgba(46,196,182,0.12)]',
        coreCard: 'bg-[#2EC4B6]/[0.08] border-[#2EC4B6] shadow-lg shadow-black/30 hover:shadow-[0_10px_40px_rgba(46,196,182,0.12)]',
        coreBadge: 'bg-[#2EC4B6] text-[#121212]',
        iconBox: 'bg-[#2EC4B6]/[0.12] text-[#2EC4B6]',
        step: 'text-[#6B6B6B] group-hover:text-[#2EC4B6]',
        chip: 'bg-[#262626] text-[#FAF3E0] border border-[#333333]',
        title: 'text-[#FAF3E0]',
        desc: 'text-[#A0A0A0]',
        bar: 'bg-[#333333] group-hover:w-full group-hover:bg-[#2EC4B6]',
        panel: 'bg-[#1A1A1A] border-[#262626] shadow-black/40',
        btnActive: 'bg-[#2EC4B6] text-[#121212] border-[#2EC4B6] scale-[1.02]',
        btnInactive: 'bg-[#262626] border-[#333333] text-[#FAF3E0] hover:border-[#2EC4B6]',
        btnIconInactive: 'text-[#A0A0A0]',
        detail: 'bg-[#212121] border-[#262626]',
        kpiChip: 'bg-[#2EC4B6]/[0.12] text-[#2EC4B6]',
        strong: 'text-[#FAF3E0]',
        checkIcon: 'text-[#FAF3E0]',
        checkText: 'text-[#A0A0A0]',
      }
    : {
        sectionBg: 'bg-[#F8F9FA]',
        blob: 'bg-[#0F9D8F]/5',
        label: 'text-[#0F9D8F]',
        heading: 'text-[#121212]',
        subtext: 'text-[#5F6368]',
        card: 'bg-[#FFFFFF] border-[#E5E7EB] shadow-md shadow-black/5 hover:border-[#0F9D8F] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)]',
        coreCard: 'bg-[#0F9D8F]/[0.06] border-[#0F9D8F] shadow-md shadow-black/5 hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)]',
        coreBadge: 'bg-[#0F9D8F] text-[#FFFFFF]',
        iconBox: 'bg-[#0F9D8F]/10 text-[#0F9D8F]',
        step: 'text-[#9AA0A6] group-hover:text-[#0F9D8F]',
        chip: 'bg-[#F1F3F5] text-[#121212] border border-[#E5E7EB]',
        title: 'text-[#121212]',
        desc: 'text-[#5F6368]',
        bar: 'bg-[#E5E7EB] group-hover:w-full group-hover:bg-[#0F9D8F]',
        panel: 'bg-[#FFFFFF] border-[#E5E7EB] shadow-black/5',
        btnActive: 'bg-[#0F9D8F] text-[#FFFFFF] border-[#0F9D8F] scale-[1.02]',
        btnInactive: 'bg-[#F1F3F5] border-[#E5E7EB] text-[#121212] hover:border-[#0F9D8F]',
        btnIconInactive: 'text-[#5F6368]',
        detail: 'bg-[#F8F9FA] border-[#E5E7EB]',
        kpiChip: 'bg-[#0F9D8F]/10 text-[#0F9D8F]',
        strong: 'text-[#121212]',
        checkIcon: 'text-[#121212]',
        checkText: 'text-[#5F6368]',
      }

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
  // core: true -> the one highlighted "Core Skill" card (move it to any other card if needed)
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
      core: true,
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
      badge: 'Visual & Reels SEO',
      focus: 'Reels Retention, Profile Keyword Search, Story Engagement Funnels, Grid Aesthetics.',
      kpi: '+220% Explore Feed Reach',
    },
    {
      name: 'LinkedIn SMO',
      icon: FaLinkedinIn,
      badge: 'B2B Thought Leadership',
      focus: 'Creator Mode Optimization, Carousel Dwell-Time, Executive Branding, InMail Hooks.',
      kpi: '4.5x Profile Inbound Leads',
    },
    {
      name: 'YouTube SMO',
      icon: FaYoutube,
      badge: 'Video Search & Shorts',
      focus: 'Shorts Hook Optimization, High-CTR Thumbnail Strategy, Tag/Description Search Indexing.',
      kpi: '3.8x Organic Watch Hours',
    },
    {
      name: 'Facebook SMO',
      icon: FaFacebookF,
      badge: 'Viral Groups & Pages',
      focus: 'Page Authority Scoring, Community Group Funneling, Viral Video Share Triggers.',
      kpi: '+180% Organic Post Shares',
    },
  ]

  const checklist = [
    'Search Intent Optimization',
    'Hashtag Clustering',
    'Dwell-Time Content Structuring',
    'Conversion-Focused Bios',
  ]

  return (
    <section
      id="specialist"
      className={`relative py-20 lg:py-28 overflow-hidden transition-colors duration-500 ${t.sectionBg}`}
    >
      {/* Background Ambient Glow */}
      <div className={`absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] rounded-full blur-3xl pointer-events-none -z-10 transition-colors duration-500 ${t.blob}`} />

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
                className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] transition-colors duration-500 ${t.label}`}
              >
                <HiSparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
                <span>Social Media Optimization (SMO) Dedicated</span>
              </div>
            </motion.div>

            <motion.h2
              variants={cardVariants}
              className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight transition-colors duration-500 ${t.heading}`}
            >
              Mastering Social Algorithms for{' '}
              <span>
                Explosive Organic Growth
              </span>
            </motion.h2>

            <motion.p
              variants={cardVariants}
              className={`text-sm sm:text-base font-medium max-w-xl mx-auto leading-[1.7] transition-colors duration-500 ${t.subtext}`}
            >
              SMO isn't just about posting daily. It's about data-driven profile indexing, keyword-rich metadata, audience retention hacking, and viral distribution.
            </motion.p>
          </div>

          {/* Strategy cards: 1 column on mobile, 2 on tablet, 4 on desktop */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {smoStrategies.map((item, index) => {
              const IconComp = item.icon
              return (
                <motion.div
                  key={index}
                  variants={cardVariants}
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                  className={`relative p-7 sm:p-8 rounded-2xl border backdrop-blur-xl transition-all duration-300 group flex flex-col justify-between ${
                    item.core ? t.coreCard : t.card
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 ${t.iconBox}`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className={`text-xl font-black transition-colors ${t.step}`}>
                        {item.step}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full inline-block transition-colors duration-500 ${t.chip}`}>
                        {item.highlight}
                      </span>
                      {item.core && (
                        <span className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full inline-block ${t.coreBadge}`}>
                          Core Skill
                        </span>
                      )}
                    </div>

                    <h3
                      className={`text-base sm:text-lg font-black mb-2 transition-colors duration-300 ${t.title}`}
                    >
                      {item.title}
                    </h3>

                    <p
                      className={`text-xs sm:text-sm font-medium leading-relaxed transition-colors duration-500 ${t.desc}`}
                    >
                      {item.desc}
                    </p>
                  </div>

                  <div className={`mt-5 w-8 h-1 rounded-full transition-all duration-300 ${t.bar}`} />
                </motion.div>
              )
            })}
          </div>

          <motion.div
            variants={cardVariants}
            className={`p-6 sm:p-10 rounded-3xl border shadow-xl transition-colors duration-500 ${t.panel}`}
          >
            <div className="flex flex-col lg:flex-row gap-8 items-center">
              
              <div className="w-full lg:w-5/12 space-y-3">
                <div className="mb-4">
                  <span className={`text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-500 ${t.label}`}>Targeted Frameworks</span>
                  <h3 className={`text-xl sm:text-2xl font-black mt-1 transition-colors duration-500 ${t.heading}`}>Platform-Tailored SMO</h3>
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
                          isSelected ? t.btnActive : t.btnInactive
                        }`}
                      >
                        <PlatformIcon className={`w-4 h-4 ${isSelected ? '' : t.btnIconInactive}`} />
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
                    className={`p-6 sm:p-8 rounded-2xl border transition-colors duration-500 ${t.detail}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-10 h-10 rounded-xl flex items-center justify-center ${t.iconBox}`}
                        >
                          {React.createElement(platforms[activePlatform].icon, { className: 'w-5 h-5' })}
                        </div>
                        <div>
                          <h4 className={`text-lg font-black transition-colors duration-500 ${t.title}`}>
                            {platforms[activePlatform].name}
                          </h4>
                          <span className={`text-xs font-bold transition-colors duration-500 ${t.desc}`}>
                            {platforms[activePlatform].badge}
                          </span>
                        </div>
                      </div>

                      <span className={`text-xs font-extrabold px-3 py-1.5 rounded-full flex items-center gap-1 transition-colors duration-500 ${t.kpiChip}`}>
                        <HiLightningBolt className="w-3.5 h-3.5" />
                        {platforms[activePlatform].kpi}
                      </span>
                    </div>

                    <p className={`text-xs sm:text-sm font-medium leading-[1.7] mb-6 transition-colors duration-500 ${t.desc}`}>
                      <strong className={t.strong}>Key Focus:</strong> {platforms[activePlatform].focus}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold">
                      {checklist.map((text, cIdx) => (
                        <div key={cIdx} className={`flex items-center gap-2 transition-colors duration-500 ${t.checkText}`}>
                          <FaCheckCircle className={`flex-shrink-0 ${t.checkIcon}`} />
                          <span>{text}</span>
                        </div>
                      ))}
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