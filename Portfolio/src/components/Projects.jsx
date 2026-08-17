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
  FaArrowRight 
} from 'react-icons/fa'
import { HiSparkles, HiTrendingUp } from 'react-icons/hi'

export default function Projects({ isDarkMode = false }) {
  const [activeFilter, setActiveFilter] = useState('All')

  const projectsData = [
    {
      id: 1,
      title: 'Bachpan Boutique',
      category: 'Fashion & Retail',
      type: 'Local & E-Commerce',
      icon: FaShoppingBag,
      themeColor: 'from-pink-500 via-rose-500 to-amber-400',
      accentBg: 'bg-rose-50 text-rose-600 border-rose-200',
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
      themeColor: 'from-emerald-500 via-teal-500 to-sky-500',
      accentBg: 'bg-emerald-50 text-emerald-600 border-emerald-200',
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
      themeColor: 'from-purple-600 via-violet-500 to-indigo-500',
      accentBg: 'bg-purple-50 text-purple-600 border-purple-200',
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
      title: 'FitPulse Nutrition',
      category: 'Health & Fitness',
      type: 'D2C E-Commerce Brand',
      icon: FaDumbbell,
      themeColor: 'from-sky-500 via-blue-600 to-cyan-400',
      accentBg: 'bg-sky-50 text-sky-600 border-sky-200',
      desc: 'Supplements D2C brand ke liye micro-influencer product placement, organic YouTube Shorts SEO, aur retargeting ad funnels create kiye.',
      kpis: [
        { label: 'Store Revenue', value: '$45K/mo' },
        { label: 'Overall ROAS', value: '4.6x' },
        { label: 'Subscriber List', value: '12K+' },
      ],
      tags: ['Performance Marketing', 'Shorts SEO', 'Email Marketing', 'CRO'],
      link: '#',
    },
  ]

  const categories = ['All', 'Fashion & Retail', 'Hyperlocal Business', 'Beauty & Salon', 'Health & Fitness']

  const filteredProjects = activeFilter === 'All' 
    ? projectsData 
    : projectsData.filter(item => item.category === activeFilter)

  return (
    <section
      id="projects"
      className="relative py-20 lg:py-28 overflow-hidden transition-colors duration-500 bg-gradient-to-b from-white via-blue-50 to-sky-50 text-slate-900"
    >
      <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-sky-200/30 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-block">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-sm bg-sky-100 border border-sky-300 text-sky-700">
              <HiSparkles className="text-sky-600 w-4 h-4" />
              <span>Proven Growth Case Studies</span>
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900">
            Real Businesses,{' '}
            <span className="bg-gradient-to-r from-sky-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
              Real Revenue Impact
            </span>
          </h2>

          <p className="text-sm sm:text-base font-medium text-slate-600 max-w-xl mx-auto">
            Take a look at how data-backed SMO, local funnel targeting, and performance ads scaled these brands.
          </p>

          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                  activeFilter === cat
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-blue-400/40 scale-105'
                    : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-sky-50 border border-slate-200'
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
                  className="relative rounded-3xl p-7 sm:p-8 bg-white border border-slate-200 hover:border-sky-300 shadow-lg hover:shadow-sky-200 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="flex items-center gap-3.5">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br ${project.themeColor} text-white shadow-lg shadow-slate-300/40 group-hover:scale-110 transition-transform duration-300`}>
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-xl sm:text-2xl font-black text-slate-900 group-hover:text-sky-600 transition-colors">
                            {project.title}
                          </h3>
                          <span className="text-xs font-bold text-slate-500">
                            {project.type}
                          </span>
                        </div>
                      </div>

                      <a
                        href={project.link}
                        className="p-3 rounded-xl bg-slate-100 border border-slate-300 text-slate-600 hover:text-white hover:bg-sky-500 hover:border-sky-500 transition-all shadow-sm"
                        aria-label="View Case Study"
                      >
                        <FaExternalLinkAlt className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed mb-6">
                      {project.desc}
                    </p>

                    <div className="grid grid-cols-3 gap-2.5 p-3 sm:p-4 rounded-2xl bg-sky-50 border border-sky-200 mb-6">
                      {project.kpis.map((kpi, kIdx) => (
                        <div key={kIdx} className="text-center">
                          <p className="text-base sm:text-lg font-black text-sky-600">
                            {kpi.value}
                          </p>
                          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                            {kpi.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200">
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-sky-50 text-sky-700 border border-sky-200"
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

        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-6 rounded-3xl bg-gradient-to-r from-sky-100 via-blue-50 to-sky-100 border border-sky-300 shadow-lg">
            <div className="text-center sm:text-left">
              <h4 className="text-base sm:text-lg font-bold text-slate-900">Want similar growth for your brand?</h4>
              <p className="text-xs sm:text-sm text-slate-600">Get a custom SMO & ad campaign audit tailored for your business.</p>
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-600 hover:to-blue-700 shadow-md shadow-blue-300/40 transition-all whitespace-nowrap"
            >
              <span>Get Free Strategy</span>
              <FaArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

      </div>
    </section>
  )
}