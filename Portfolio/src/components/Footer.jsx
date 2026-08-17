import React from 'react'
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube, FaGithub } from 'react-icons/fa'
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">

        <div>
          <h2 className="text-2xl font-bold mb-4">Your Brand</h2>
          <p className="text-gray-400 text-sm">
            Transforming Businesses Through Data-Driven Digital Strategies</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#" className="hover:text-white transition">About</a></li>
            <li><a href="#" className="hover:text-white transition">Services</a></li>
            <li><a href="#" className="hover:text-white transition">Projects</a></li>
            <li><a href="#" className="hover:text-white transition">Specialization</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Contact</h3>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-center gap-2">
              <MdLocationOn className="text-blue-400" />
              <span>Narvana,Haryana</span>
            </li>
            <li className="flex items-center gap-2">
              <MdPhone className="text-blue-400" />
              <span>+7206317653</span>
            </li>
            <li className="flex items-center gap-2">
              <MdEmail className="text-blue-400" />
              <span>sourabhsharma7206317653@gmail.com</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            <a href="https://www.facebook.com/share/19JbSCGqrr/" className="bg-gray-800 p-2 rounded-full hover:bg-blue-600 transition">
              <FaFacebook size={24} />
            </a>

            <a href="https://www.instagram.com/sourabhsharma.1/" className="bg-gray-800 p-2 rounded-full hover:bg-pink-600 transition">
              <FaInstagram size={24} />
            </a>

            <a href="#" className="bg-gray-800 p-2 rounded-full hover:bg-gray-600 transition">
              <FaGithub size={24} />
            </a>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Your Brand. All rights reserved.
      </div>
    </footer>
  )
}