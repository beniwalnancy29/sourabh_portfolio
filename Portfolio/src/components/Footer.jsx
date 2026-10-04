import React from 'react'
import { FaFacebook, FaTwitter, FaInstagram, FaGithub } from 'react-icons/fa'
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md'
import { useTheme } from '../context/ThemeContext'

export default function Footer() {
  const { isDarkMode } = useTheme()

  // true  -> footer stays dark (#0D0D0D) in light mode too (recommended, strong page ending)
  // false -> footer switches to a light version (#F1F3F5) in light mode
  const keepFooterDark = true
  const dark = keepFooterDark || isDarkMode

  // Footer palette
  // Dark : bg #0D0D0D | border #262626 | heading #FAF3E0 | links #A0A0A0 (hover teal #2EC4B6) | copyright #6B6B6B
  // Light: bg #F1F3F5 | border #E5E7EB | heading #121212 | links #5F6368 (hover teal #0F9D8F) | copyright #9AA0A6
  const t = dark
    ? {
        bg: 'bg-[#0D0D0D]',
        topLine: 'bg-gradient-to-r from-transparent via-[#2EC4B6] to-transparent',
        name: 'text-[#FAF3E0]',
        tagline: 'text-[#A0A0A0]',
        heading: 'text-[#FAF3E0]',
        link: 'text-[#A0A0A0] hover:text-[#2EC4B6]',
        contactIcon: 'text-[#A0A0A0]',
        contactText: 'text-[#A0A0A0]',
        contactLink: 'text-[#FAF3E0] hover:text-[#2EC4B6]',
        social: 'bg-[#262626] text-[#A0A0A0] hover:bg-[#2EC4B6] hover:text-[#121212]',
        divider: 'border-[#1F1F1F]',
        copyright: 'text-[#6B6B6B]',
      }
    : {
        bg: 'bg-[#F1F3F5] border-t border-[#E5E7EB]',
        topLine: 'hidden',
        name: 'text-[#121212]',
        tagline: 'text-[#5F6368]',
        heading: 'text-[#121212]',
        link: 'text-[#5F6368] hover:text-[#0F9D8F]',
        contactIcon: 'text-[#5F6368]',
        contactText: 'text-[#5F6368]',
        contactLink: 'text-[#121212] hover:text-[#0F9D8F]',
        social: 'bg-[#FFFFFF] border border-[#E5E7EB] text-[#5F6368] hover:bg-[#0F9D8F] hover:border-[#0F9D8F] hover:text-[#FFFFFF]',
        divider: 'border-[#E5E7EB]',
        copyright: 'text-[#9AA0A6]',
      }

  const headingClass = `text-sm font-bold uppercase tracking-[0.15em] mb-5 transition-colors duration-500 ${t.heading}`
  const linkClass = `text-sm transition-colors duration-300 ${t.link}`

  return (
    <footer className={`relative transition-colors duration-500 pt-14 pb-8 px-4 ${t.bg}`}>
      {/* Thin teal line on top */}
      <div className={`absolute top-0 left-0 right-0 h-px ${t.topLine}`} />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8">

        <div>
          <h2 className={`text-2xl font-bold mb-4 transition-colors duration-500 ${t.name}`}>
            Sourabh Sharma
          </h2>
          <p className={`text-sm leading-[1.7] max-w-xs transition-colors duration-500 ${t.tagline}`}>
            Transforming Businesses Through Data-Driven Digital Strategies
          </p>
        </div>

        <div>
          <h3 className={headingClass}>
            Quick Links
          </h3>
          <ul className="space-y-3">
            <li>
              <a href="#about" className={linkClass}>
                About
              </a>
            </li>
            <li>
              <a href="#projects" className={linkClass}>
                Projects
              </a>
            </li>
            <li>
              <a href="#specialist" className={linkClass}>
                Specialization
              </a>
            </li>
            <li>
              <a href="#contact" className={linkClass}>
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={headingClass}>
            Contact
          </h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-2.5">
              <MdLocationOn className={`flex-shrink-0 ${t.contactIcon}`} />
              <span className={`text-sm ${t.contactText}`}>
                Narvana, Haryana
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <MdPhone className={`flex-shrink-0 ${t.contactIcon}`} />
              <a
                href="tel:+917206317653"
                className={`text-sm transition-colors duration-300 ${t.contactLink}`}
              >
                +7206317653
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MdEmail className={`flex-shrink-0 ${t.contactIcon}`} />
              <a
                href="mailto:sourabhsharma7206317653@gmail.com"
                className={`text-sm break-all transition-colors duration-300 ${t.contactLink}`}
              >
                sourabhsharma7206317653@gmail.com
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={headingClass}>
            Follow Us
          </h3>
          <div className="flex gap-3">
            <a 
              href="https://www.facebook.com/share/19JbSCGqrr/" 
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={`p-2.5 rounded-full transition-all duration-300 ${t.social}`}
            >
              <FaFacebook size={20} />
            </a>

            <a 
              href="https://www.instagram.com/sourabhsharma.1/" 
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={`p-2.5 rounded-full transition-all duration-300 ${t.social}`}
            >
              <FaInstagram size={20} />
            </a>

            <a 
              href="https://github.com/sourabhsharma08" 
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className={`p-2.5 rounded-full transition-all duration-300 ${t.social}`}
            >
              <FaGithub size={20} />
            </a>

            
          </div>
        </div>
      </div>

      <div className={`max-w-7xl mx-auto border-t mt-10 pt-6 text-center text-[13px] transition-colors duration-500 ${t.divider} ${t.copyright}`}>
        © {new Date().getFullYear()} Sourabh Sharma. All rights reserved.
      </div>
    </footer>
  )
}