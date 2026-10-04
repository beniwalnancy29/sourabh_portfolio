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
  FaArrowRight,
  FaGraduationCap,
  FaSchool
} from 'react-icons/fa'
import { HiSparkles, HiTrendingUp } from 'react-icons/hi'
import { useTheme } from '../context/ThemeContext'

export default function About() {
  const { isDarkMode } = useTheme()

  // About section palette (same family as Hero, slightly different surface)
  // Dark : section #1A1A1A | cards #1E1E1E / border #262626 | chips #262626 / border #333 | heading #FAF3E0 | paragraph #B8B8B8 | label & stat numbers #2EC4B6
  // Light: section #FFFFFF | cards #FFFFFF / border #E5E7EB | chips #F1F3F5 | stats cards #FAF3E0 | heading #121212 | paragraph #5F6368 | label & stat numbers #0F9D8F
  const t = isDarkMode
    ? {
        sectionBg: 'bg-[#1A1A1A]',
        blob: 'bg-[#2EC4B6]/5',
        label: 'text-[#2EC4B6]',
        heading: 'text-[#FAF3E0]',
        highlight: 'text-[#FAF3E0]',
        paragraph: 'text-[#B8B8B8]',
        mainText: 'text-[#FAF3E0]',
        secondaryText: 'text-[#A0A0A0]',
        accentText: 'text-[#2EC4B6]',
        card: 'bg-[#1E1E1E] border-[#262626] shadow-lg shadow-black/30 hover:border-[#3A3A3A]',
        iconBox: 'bg-[#262626] text-[#FAF3E0]',
        chip: 'bg-[#262626] text-[#FAF3E0] border border-[#333333] hover:border-[#2EC4B6]',
        bar: 'bg-[#333333] group-hover:w-full group-hover:bg-[#2EC4B6]',
        statsPanel: 'bg-[#1E1E1E] border-[#262626] shadow-black/40',
        statIconBox: 'bg-[#262626]',
      }
    : {
        sectionBg: 'bg-[#FFFFFF]',
        blob: 'bg-[#0F9D8F]/5',
        label: 'text-[#0F9D8F]',
        heading: 'text-[#121212]',
        highlight: 'text-[#121212]',
        paragraph: 'text-[#5F6368]',
        mainText: 'text-[#121212]',
        secondaryText: 'text-[#5F6368]',
        accentText: 'text-[#0F9D8F]',
        card: 'bg-[#FFFFFF] border-[#E5E7EB] shadow-md shadow-black/5 hover:shadow-xl hover:border-[#D1D5DB]',
        iconBox: 'bg-[#F1F3F5] text-[#121212]',
        chip: 'bg-[#F1F3F5] text-[#121212] border border-[#E5E7EB] hover:border-[#0F9D8F]',
        bar: 'bg-[#E5E7EB] group-hover:w-full group-hover:bg-[#0F9D8F]',
        statsPanel: 'bg-[#FAF3E0] border-[#E5E7EB] shadow-black/5',
        statIconBox: 'bg-[#FFFFFF]',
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

  const pillars = [
    {
      icon: FaHashtag,
      title: 'Viral SMO Strategy',
      desc: 'Algorithm hacking & hashtag architecture for organic reach.',
      badge: 'Organic Scale',
    },
    {
      icon: FaBullhorn,
      title: 'Performance Ads',
      desc: 'Meta & Google Ads targeted for maximum ROI & conversions.',
      badge: 'Paid Growth',
    },
    {
      icon: FaUsers,
      title: 'Community Building',
      desc: 'Turning passive followers into loyal brand advocates.',
      badge: 'Engagement',
    },
    {
      icon: HiTrendingUp,
      title: 'Conversion Funnels',
      desc: 'High-intent lead generation & conversion rate optimization.',
      badge: 'Revenue',
    },
  ]

  const stats = [
    { number: '3+', label: 'Years Exp.', icon: FaAward },
    { number: '150+', label: 'Campaigns', icon: FaRocket },
    { number: '5M+', label: 'Impressions', icon: FaShareAlt },
    { number: '4.8x', label: 'Avg. ROAS', icon: FaBolt },
  ]

  const education = [
    {
      icon: FaSchool,
      title: '10th',
      institute: 'Haryana Board (HBSE)',
      badge: 'Secondary',
    },
    {
      icon: FaSchool,
      title: '12th',
      institute: 'Haryana Board (HBSE)',
      badge: 'Senior Secondary',
    },
    {
      icon: FaGraduationCap,
      title: 'BCA',
      institute: 'Bachelor of Computer Applications',
      badge: 'Graduation',
    },
  ]

  return (
    <section
      id="about"
      className={`relative py-20 lg:py-28 overflow-hidden transition-colors duration-500 ${t.sectionBg}`}
    >
      <div className={`absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[350px] rounded-full blur-3xl pointer-events-none -z-10 transition-colors duration-500 ${t.blob}`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="space-y-16"
        >
          <div className="text-center max-w-2xl mx-auto space-y-4">
            {/* Section label */}
            <motion.div variants={cardVariants} className="inline-block">
              <div
                className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] transition-colors duration-500 ${t.label}`}
              >
                <HiSparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
                <span>Growth Architect</span>
              </div>
            </motion.div>

            <motion.h2
              variants={cardVariants}
              className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight transition-colors duration-500 ${t.heading}`}
            >
              Transforming Attention Into{' '}
              <span className={t.highlight}>
                Measurable Revenue
              </span>
            </motion.h2>

            <motion.p
              variants={cardVariants}
              className={`text-sm sm:text-base font-medium max-w-[650px] mx-auto leading-[1.7] transition-colors duration-500 ${t.paragraph}`}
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
                  className={`relative p-6 sm:p-7 rounded-3xl border backdrop-blur-xl transition-all duration-300 group ${t.card}`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300 ${t.iconBox}`}
                    >
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span
                      className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full transition-colors duration-300 ${t.chip}`}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3
                    className={`text-lg font-black mb-2 transition-colors duration-300 ${t.mainText}`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm font-medium leading-relaxed transition-colors duration-500 ${t.secondaryText}`}
                  >
                    {item.desc}
                  </p>

                  <div className={`mt-5 w-8 h-1 rounded-full transition-all duration-300 ${t.bar}`} />
                </motion.div>
              )
            })}
          </div>

          <motion.div
            variants={cardVariants}
            className={`grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 p-6 sm:p-8 rounded-3xl border shadow-xl transition-colors duration-500 ${t.statsPanel}`}
          >
            {stats.map((stat, index) => {
              const StatIcon = stat.icon
              return (
                <div
                  key={index}
                  className="flex items-center gap-3.5 sm:gap-4 p-2 sm:p-3 justify-center lg:justify-start"
                >
                  <div
                    className={`p-3 rounded-2xl transition-colors duration-500 ${t.statIconBox}`}
                  >
                    <StatIcon className={`w-5 h-5 ${t.secondaryText}`} />
                  </div>
                  <div>
                    <h4
                      className={`text-xl sm:text-2xl font-black transition-colors duration-500 ${t.accentText}`}
                    >
                      {stat.number}
                    </h4>
                    <p
                      className={`text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors duration-500 ${t.secondaryText}`}
                    >
                      {stat.label}
                    </p>
                  </div>
                </div>
              )
            })}
          </motion.div>

          <motion.div variants={cardVariants} className="space-y-6">
            <h3
              className={`text-center text-2xl sm:text-3xl font-black tracking-tight transition-colors duration-500 ${t.heading}`}
            >
              Education
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {education.map((edu, index) => {
                const EduIcon = edu.icon
                return (
                  <motion.div
                    key={index}
                    variants={cardVariants}
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 350, damping: 20 }}
                    className={`relative p-6 sm:p-7 rounded-3xl border backdrop-blur-xl transition-all duration-300 group ${t.card}`}
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300 ${t.iconBox}`}
                      >
                        <EduIcon className="w-6 h-6" />
                      </div>
                      <span
                        className={`text-[10px] font-extrabold uppercase px-2.5 py-1 rounded-full transition-colors duration-300 ${t.chip}`}
                      >
                        {edu.badge}
                      </span>
                    </div>

                    <h4
                      className={`text-lg font-black mb-2 transition-colors duration-300 ${t.mainText}`}
                    >
                      {edu.title}
                    </h4>
                    <p
                      className={`text-xs sm:text-sm font-medium leading-relaxed transition-colors duration-500 ${t.secondaryText}`}
                    >
                      {edu.institute}
                    </p>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>

          <motion.div variants={cardVariants} className="text-center pt-2">
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}