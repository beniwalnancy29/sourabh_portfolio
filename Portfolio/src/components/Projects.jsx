import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  FaExternalLinkAlt, 
  FaChartLine, 
  FaHashtag, 
  FaInstagram, 
  FaShoppingBag, 
  FaStore, 
  FaSpa, 
  FaDumbbell,
  FaArrowRight,
  FaGraduationCap,
  FaUsers
} from 'react-icons/fa'
import { HiSparkles, HiTrendingUp } from 'react-icons/hi'
import { useTheme } from '../context/ThemeContext'

export default function Projects() {
  const { isDarkMode } = useTheme()
  const [activeFilter, setActiveFilter] = useState('All')

  const projectsData = [
    {
      id: 1,
      title: 'Bachpan Boutique',
      category: 'Fashion & Retail',
      type: 'Local & E-Commerce',
      icon: FaShoppingBag,
      themeColor: isDarkMode 
        ? 'from-indigo-600 to-purple-600' 
        : 'from-indigo-500 to-purple-500',
      desc: 'Kids & ethnic apparel brand ke liye Instagram Reels SEO, catalogue ads, aur local festive campaigns ke zariye footfall aur online orders multiply kiye.',
      kpis: [
        { label: 'Organic Reach', value: '+340%' },
        { label: 'Sales Growth', value: '3.8x ROAS' },
        { label: 'Local Footfall', value: '+180%' },
      ],
      tags: ['Instagram SMO', 'Reels Strategy', 'Meta Catalog Ads', 'Local SEO'],
      link: '#',
    },
    {
      id: 2,
      title: 'Pados Ki Dukan',
      category: 'Hyperlocal Business',
      type: 'Quick Commerce / Retail',
      icon: FaStore,
      themeColor: isDarkMode 
        ? 'from-purple-600 to-pink-600' 
        : 'from-purple-500 to-pink-500',
      desc: 'Local grocery & daily essentials store ko WhatsApp Commerce aur geo-targeted hyperlocal Facebook/Instagram ads ke zariye area-wide household brand banaya.',
      kpis: [
        { label: 'Monthly Orders', value: '1,200+' },
        { label: 'Ad CAC Reduction', value: '-42%' },
        { label: 'WhatsApp Leads', value: '450+/mo' },
      ],
      tags: ['Hyperlocal Ads', 'WhatsApp Funnels', 'Community Groups', 'GMB SEO'],
      link: '#',
    },
    {
      id: 3,
      title: 'Simmi Makeup Studio',
      category: 'Beauty & Salon',
      type: 'Bridal & Luxury Studio',
      icon: FaSpa,
      themeColor: isDarkMode 
        ? 'from-pink-600 to-indigo-600' 
        : 'from-pink-500 to-indigo-500',
      desc: 'High-ticket bridal bookings ke liye aesthetic grid transformation, influencer collaboration reels, aur wedding season lead generation funnels implement kiye.',
      kpis: [
        { label: 'Bridal Bookings', value: '85+ Season' },
        { label: 'Video Views', value: '1.2M+' },
        { label: 'Inbound Inquiries', value: '5.2x' },
      ],
      tags: ['Aesthetic Grid SEO', 'Bridal Lead Funnels', 'Viral Reels', 'Influencer SMO'],
      link: '#',
    },
    {
      id: 4,
      title: 'Shubham Suit & Sadi',
      category: 'Fashion & Retail',
      type: 'Local Boutique & Wedding Wear',
      icon: FaShoppingBag,
      themeColor: isDarkMode 
        ? 'from-rose-600 to-pink-600' 
        : 'from-rose-500 to-pink-500',
      desc: 'Wedding & festive season mein targeted Instagram campaigns, influencer collaborations, aur local SEO strategies ke zariye footfall aur bridal wear bookings mein record growth achieve kiya.',
      kpis: [
        { label: 'Bridal Bookings', value: '120+ Season' },
        { label: 'Instagram Reach', value: '890K+' },
        { label: 'Store Walk-ins', value: '+210%' },
      ],
      tags: ['Fashion SMO', 'Influencer Collab', 'Wedding Campaigns', 'Local SEO'],
      link: '#',
    },
    {
      id: 5,
      title: 'Hartron Advanced Skill Centre',
      category: 'Education & Training',
      type: 'Skill Development Institute',
      icon: FaGraduationCap,
      themeColor: isDarkMode 
        ? 'from-emerald-600 to-teal-600' 
        : 'from-emerald-500 to-teal-500',
      desc: 'Government-affiliated skill development centre ko LinkedIn campaigns, YouTube career content SEO, aur student enrollment funnels ke zariye pan-India visibility aur course enrollments boost kiye.',
      kpis: [
        { label: 'Enrollments', value: '2,400+' },
        { label: 'Course Completion', value: '87%' },
        { label: 'Placement Rate', value: '64%' },
      ],
      tags: ['LinkedIn Ads', 'YouTube SEO', 'Enrollment Funnels', 'Education Marketing'],
      link: '#',
    },
  ]

  const categories = ['All', 'Fashion & Retail', 'Hyperlocal Business', 'Beauty & Salon', 'Education & Training']

  const filteredProjects = activeFilter === 'All' 
    ? projectsData 
    : projectsData.filter(item => item.category === activeFilter)

  return (
    <section
      id="projects"
      className={`relative py-20 lg:py-28 overflow-hidden transition-colors duration-500 ${
        isDarkMode 
          ? 'bg-slate-950' 
          : 'bg-gradient-to-br from-indigo-50/50 via-white to-purple-50/50'
      }`}
    >
      <div className={`absolute top-10 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none -z-10 transition-colors duration-500 ${
        isDarkMode ? 'bg-indigo-600/20' : 'bg-indigo-300/20'
      }`} />
      <div className={`absolute bottom-10 right-1/4 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none -z-10 transition-colors duration-500 ${
        isDarkMode ? 'bg-purple-600/20' : 'bg-purple-300/20'
      }`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-block">
            <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-sm transition-all duration-500 ${
              isDarkMode 
                ? 'bg-slate-800/80 border border-slate-700 text-indigo-300' 
                : 'bg-white border border-indigo-200 text-indigo-700 shadow-indigo-100/50'
            }`}>
              <HiSparkles className={`w-4 h-4 ${
                isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
              }`} />
              <span>Proven Growth Case Studies</span>
            </div>
          </div>

          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight transition-colors duration-500 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Real Businesses,{' '}
            <span className={`bg-gradient-to-r ${
              isDarkMode 
                ? 'from-indigo-400 via-purple-400 to-pink-400' 
                : 'from-indigo-600 via-purple-600 to-pink-600'
            } bg-clip-text text-transparent`}>
              Real Revenue Impact
            </span>
          </h2>

          <p className={`text-sm sm:text-base font-medium max-w-xl mx-auto transition-colors duration-500 ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Take a look at how data-backed SMO, local funnel targeting, and performance ads scaled these brands.
          </p>

          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                  activeFilter === cat
                    ? isDarkMode
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-700/40 scale-105'
                      : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/40 scale-105'
                    : isDarkMode
                      ? 'bg-slate-800/50 text-slate-300 hover:text-white hover:bg-slate-700/50 border border-slate-700'
                      : 'bg-white text-slate-600 hover:text-indigo-700 hover:bg-indigo-50 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => {
              const IconComp = project.icon
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  whileHover={{ y: -6 }}
                  className={`relative rounded-3xl p-7 sm:p-8 border backdrop-blur-xl transition-all duration-300 flex flex-col justify-between group ${
                    isDarkMode 
                      ? 'bg-slate-900/80 border-slate-700 hover:border-indigo-500 shadow-lg shadow-slate-900/50 hover:shadow-indigo-900/30' 
                      : 'bg-white border-indigo-200 hover:border-indigo-400 shadow-lg hover:shadow-indigo-200'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-3.5">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${project.themeColor} text-white shadow-lg ${
                          isDarkMode ? 'shadow-indigo-800/40' : 'shadow-indigo-300/40'
                        } group-hover:scale-110 transition-transform duration-300`}>
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className={`text-xl sm:text-2xl font-black transition-colors ${
                            isDarkMode 
                              ? 'text-white group-hover:text-indigo-400' 
                              : 'text-slate-900 group-hover:text-indigo-600'
                          }`}>
                            {project.title}
                          </h3>
                          <span className={`text-xs font-bold ${
                            isDarkMode ? 'text-indigo-400' : 'text-indigo-500'
                          }`}>
                            {project.type}
                          </span>
                        </div>
                      </div>

                      <a
                        href={project.link}
                        className={`p-3 rounded-xl transition-all shadow-sm ${
                          isDarkMode 
                            ? 'bg-slate-800/50 border border-slate-700 text-slate-300 hover:text-white hover:bg-indigo-600 hover:border-indigo-600' 
                            : 'bg-indigo-50 border border-indigo-200 text-indigo-600 hover:text-white hover:bg-indigo-600 hover:border-indigo-600'
                        }`}
                        aria-label="View Case Study"
                      >
                        <FaExternalLinkAlt className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <p className={`text-xs sm:text-sm font-medium leading-relaxed mb-6 transition-colors duration-500 ${
                      isDarkMode ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                      {project.desc}
                    </p>

                    <div className={`grid grid-cols-3 gap-2.5 p-3 sm:p-4 rounded-2xl border mb-6 transition-colors duration-500 ${
                      isDarkMode 
                        ? 'bg-slate-800/50 border-slate-700' 
                        : 'bg-indigo-50 border-indigo-200'
                    }`}>
                      {project.kpis.map((kpi, kIdx) => (
                        <div key={kIdx} className="text-center">
                          <p className={`text-base sm:text-lg font-black transition-colors duration-500 ${
                            isDarkMode ? 'text-indigo-400' : 'text-indigo-600'
                          }`}>
                            {kpi.value}
                          </p>
                          <p className={`text-[10px] font-bold uppercase tracking-wider transition-colors duration-500 ${
                            isDarkMode ? 'text-slate-500' : 'text-indigo-500'
                          }`}>
                            {kpi.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className={`flex flex-wrap gap-2 pt-2 border-t transition-colors duration-500 ${
                      isDarkMode ? 'border-slate-700' : 'border-indigo-200'
                    }`}>
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg transition-colors duration-500 ${
                            isDarkMode 
                              ? 'bg-slate-800/50 text-indigo-300 border border-slate-700' 
                              : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                          }`}
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={`absolute bottom-0 left-8 right-8 h-[2px] rounded-full bg-gradient-to-r ${project.themeColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}