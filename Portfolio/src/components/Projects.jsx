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

  // Projects palette
  // Dark : section #1A1A1A | cards #1E1E1E / border #2A2A2A | heading #FAF3E0 | text #A0A0A0 | teal #2EC4B6 (tags, result numbers, hover only)
  // Light: section #F8F9FA | cards #FFFFFF / border #E5E7EB | heading #121212 | text #5F6368 | teal #0F9D8F
  const t = isDarkMode
    ? {
        sectionBg: 'bg-[#1A1A1A]',
        blob: 'bg-[#2EC4B6]/5',
        label: 'text-[#2EC4B6]',
        heading: 'text-[#FAF3E0]',
        subtext: 'text-[#A0A0A0]',
        filterActive: 'bg-[#2EC4B6] text-[#121212] border border-[#2EC4B6] scale-105',
        filterInactive: 'bg-transparent text-[#A0A0A0] border border-transparent hover:text-[#FAF3E0]',
        card: 'bg-[#1E1E1E] border-[#2A2A2A] shadow-lg shadow-black/30 hover:border-[#2EC4B6] hover:shadow-[0_10px_40px_rgba(46,196,182,0.12)]',
        visual: 'bg-gradient-to-br from-[#0F2A2E] to-[#1A1A1A]',
        visualIcon: 'text-[#2EC4B6]',
        title: 'text-[#FAF3E0]',
        type: 'text-[#A0A0A0]',
        desc: 'text-[#A0A0A0]',
        kpiPanel: 'bg-[#212121] border-[#2A2A2A]',
        kpiDivider: 'border-[#2A2A2A]',
        kpiMain: 'text-[#2EC4B6]',
        kpiSub: 'text-[#FAF3E0]',
        kpiLabel: 'text-[#A0A0A0]',
        tag: 'bg-[#2EC4B6]/[0.12] text-[#2EC4B6]',
        tagsBorder: 'border-[#2A2A2A]',
        link: 'text-[#FAF3E0] hover:text-[#2EC4B6]',
      }
    : {
        sectionBg: 'bg-[#F8F9FA]',
        blob: 'bg-[#0F9D8F]/5',
        label: 'text-[#0F9D8F]',
        heading: 'text-[#121212]',
        subtext: 'text-[#5F6368]',
        filterActive: 'bg-[#0F9D8F] text-[#FFFFFF] border border-[#0F9D8F] scale-105',
        filterInactive: 'bg-transparent text-[#5F6368] border border-transparent hover:text-[#121212]',
        card: 'bg-[#FFFFFF] border-[#E5E7EB] shadow-md shadow-black/5 hover:border-[#0F9D8F] hover:shadow-[0_10px_30px_rgba(0,0,0,0.08)]',
        visual: 'bg-gradient-to-br from-[#E6F7F5] to-[#FAF3E0]',
        visualIcon: 'text-[#0F9D8F]',
        title: 'text-[#121212]',
        type: 'text-[#5F6368]',
        desc: 'text-[#5F6368]',
        kpiPanel: 'bg-[#F8F9FA] border-[#E5E7EB]',
        kpiDivider: 'border-[#E5E7EB]',
        kpiMain: 'text-[#0F9D8F]',
        kpiSub: 'text-[#121212]',
        kpiLabel: 'text-[#5F6368]',
        tag: 'bg-[#0F9D8F]/10 text-[#0F9D8F]',
        tagsBorder: 'border-[#E5E7EB]',
        link: 'text-[#121212] hover:text-[#0F9D8F]',
      }

  // featured: true -> shown as a wide card (2 columns) when filter is "All"
  // image: optional. Add image: '/path.jpg' to any project to show a photo instead of the gradient block
  const projectsData = [
    {
      id: 1,
      title: 'Bachpan Boutique',
      category: 'Fashion & Retail',
      type: 'Local & E-Commerce',
      icon: FaShoppingBag,
      featured: true,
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
      className={`relative py-20 lg:py-28 overflow-hidden transition-colors duration-500 ${t.sectionBg}`}
    >
      <div className={`absolute top-10 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none -z-10 transition-colors duration-500 ${t.blob}`} />
      <div className={`absolute bottom-10 right-1/4 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none -z-10 transition-colors duration-500 ${t.blob}`} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          {/* Section label */}
          <div className="inline-block">
            <div className={`inline-flex items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] transition-colors duration-500 ${t.label}`}>
              <HiSparkles className="w-4 h-4" />
              <span>Proven Growth Case Studies</span>
            </div>
          </div>

          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight transition-colors duration-500 ${t.heading}`}>
            Real Businesses,{' '}
            <span>
              Real Revenue Impact
            </span>
          </h2>

          <p className={`text-sm sm:text-base font-medium max-w-xl mx-auto leading-[1.7] transition-colors duration-500 ${t.subtext}`}>
            Take a look at how data-backed SMO, local funnel targeting, and performance ads scaled these brands.
          </p>

          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {categories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-300 ${
                  activeFilter === cat ? t.filterActive : t.filterInactive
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
              const [mainKpi, ...otherKpis] = project.kpis
              const isWide = project.featured && activeFilter === 'All'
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
                    isWide ? 'md:col-span-2' : ''
                  } ${t.card}`}
                >
                  <div>
                    {/* Visual block: photo if provided, otherwise gradient + icon (same height on every card) */}
                    <div className={`relative h-40 rounded-xl overflow-hidden mb-6 flex items-center justify-center ${t.visual}`}>
                      {project.image ? (
                        <>
                          <img
                            src={project.image}
                            alt={project.title}
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-[#121212]/30" />
                        </>
                      ) : (
                        <IconComp className={`w-12 h-12 group-hover:scale-110 transition-transform duration-300 ${t.visualIcon}`} />
                      )}
                    </div>

                    <div className="mb-4">
                      <h3 className={`text-xl sm:text-2xl font-black transition-colors ${t.title}`}>
                        {project.title}
                      </h3>
                      <span className={`text-xs font-bold ${t.type}`}>
                        {project.type}
                      </span>
                    </div>

                    <p className={`text-xs sm:text-sm font-medium leading-[1.7] mb-6 transition-colors duration-500 ${t.desc}`}>
                      {project.desc}
                    </p>

                    {/* Results: one highlighted number, two supporting numbers */}
                    <div className={`p-4 sm:p-5 rounded-2xl border mb-6 transition-colors duration-500 ${t.kpiPanel}`}>
                      <div>
                        <p className={`text-3xl sm:text-4xl font-black leading-none transition-colors duration-500 ${t.kpiMain}`}>
                          {mainKpi.value}
                        </p>
                        <p className={`mt-1.5 text-[10px] font-bold uppercase tracking-wider transition-colors duration-500 ${t.kpiLabel}`}>
                          {mainKpi.label}
                        </p>
                      </div>
                      <div className={`grid grid-cols-2 gap-3 mt-4 pt-4 border-t transition-colors duration-500 ${t.kpiDivider}`}>
                        {otherKpis.map((kpi, kIdx) => (
                          <div key={kIdx}>
                            <p className={`text-base sm:text-lg font-extrabold transition-colors duration-500 ${t.kpiSub}`}>
                              {kpi.value}
                            </p>
                            <p className={`text-[10px] font-bold uppercase tracking-wider transition-colors duration-500 ${t.kpiLabel}`}>
                              {kpi.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className={`flex flex-wrap gap-2 pt-4 border-t transition-colors duration-500 ${t.tagsBorder}`}>
                      {project.tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className={`text-[11px] font-semibold px-3 py-1 rounded-full transition-colors duration-500 ${t.tag}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}