import React from 'react'
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaGithub } from 'react-icons/fa'
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md'
import { useTheme } from '../context/ThemeContext'

export default function Footer() {
  const { isDarkMode } = useTheme()

  return (
    <footer className={`transition-colors duration-500 py-10 px-4 ${
      isDarkMode 
        ? 'bg-slate-950 border-t border-slate-800' 
        : 'bg-white border-t border-indigo-100'
    }`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

        <div>
          <h2 className={`text-2xl font-bold mb-4 transition-colors duration-500 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Sourabh Sharma
          </h2>
          <p className={`text-sm transition-colors duration-500 ${
            isDarkMode ? 'text-slate-400' : 'text-slate-600'
          }`}>
            Transforming Businesses Through Data-Driven Digital Strategies
          </p>
        </div>

        <div>
          <h3 className={`text-lg font-semibold mb-4 transition-colors duration-500 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Quick Links
          </h3>
          <ul className="space-y-2">
            <li>
              <a href="#about" className={`transition-colors duration-300 ${
                isDarkMode ? 'text-slate-400 hover:text-indigo-400' : 'text-slate-600 hover:text-indigo-600'
              }`}>
                About
              </a>
            </li>
            <li>
              <a href="#projects" className={`transition-colors duration-300 ${
                isDarkMode ? 'text-slate-400 hover:text-indigo-400' : 'text-slate-600 hover:text-indigo-600'
              }`}>
                Projects
              </a>
            </li>
            <li>
              <a href="#specialist" className={`transition-colors duration-300 ${
                isDarkMode ? 'text-slate-400 hover:text-indigo-400' : 'text-slate-600 hover:text-indigo-600'
              }`}>
                Specialization
              </a>
            </li>
            <li>
              <a href="#contact" className={`transition-colors duration-300 ${
                isDarkMode ? 'text-slate-400 hover:text-indigo-400' : 'text-slate-600 hover:text-indigo-600'
              }`}>
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={`text-lg font-semibold mb-4 transition-colors duration-500 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Contact
          </h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-2">
              <MdLocationOn className={isDarkMode ? 'text-indigo-400' : 'text-indigo-600'} />
              <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>
                Narvana, Haryana
              </span>
            </li>
            <li className="flex items-center gap-2">
              <MdPhone className={isDarkMode ? 'text-indigo-400' : 'text-indigo-600'} />
              <span className={isDarkMode ? 'text-slate-400' : 'text-slate-600'}>
                +7206317653
              </span>
            </li>
            <li className="flex items-center gap-2">
              <MdEmail className={isDarkMode ? 'text-indigo-400' : 'text-indigo-600'} />
              <span className={`text-sm transition-colors duration-500 ${
                isDarkMode ? 'text-slate-400' : 'text-slate-600'
              }`}>
                sourabhsharma7206317653@gmail.com
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={`text-lg font-semibold mb-4 transition-colors duration-500 ${
            isDarkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Follow Us
          </h3>
          <div className="flex gap-4">
            <a 
              href="https://www.facebook.com/share/19JbSCGqrr/" 
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-full transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-slate-800 hover:bg-indigo-600 text-slate-400 hover:text-white' 
                  : 'bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white'
              }`}
            >
              <FaFacebook size={24} />
            </a>

            <a 
              href="https://www.instagram.com/sourabhsharma.1/" 
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-full transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-slate-800 hover:bg-purple-600 text-slate-400 hover:text-white' 
                  : 'bg-indigo-50 hover:bg-purple-600 text-indigo-600 hover:text-white'
              }`}
            >
              <FaInstagram size={24} />
            </a>

            <a 
              href="https://github.com/sourabhsharma08" 
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-full transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-slate-800 hover:bg-slate-600 text-slate-400 hover:text-white' 
                  : 'bg-indigo-50 hover:bg-slate-600 text-indigo-600 hover:text-white'
              }`}
            >
              <FaGithub size={24} />
            </a>

            <a 
              href="https://www.linkedin.com/in/sourabh-sharma-838b17384" 
              target="_blank"
              rel="noopener noreferrer"
              className={`p-2 rounded-full transition-all duration-300 ${
                isDarkMode 
                  ? 'bg-slate-800 hover:bg-blue-600 text-slate-400 hover:text-white' 
                  : 'bg-indigo-50 hover:bg-blue-600 text-indigo-600 hover:text-white'
              }`}
            >
              <FaYoutube size={24} />
            </a>
          </div>
        </div>
      </div>

      <div className={`border-t mt-8 pt-6 text-center text-sm transition-colors duration-500 ${
        isDarkMode 
          ? 'border-slate-800 text-slate-500' 
          : 'border-indigo-100 text-slate-500'
      }`}>
        {new Date().getFullYear()} Sourabh Sharma. All rights reserved.
      </div>
    </footer>
  )
}