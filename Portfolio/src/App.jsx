import React from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Specialist from './components/Specialist.jsx'
import Projects from './components/Projects.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div>
      <Navbar/>
      <Hero/>
      <About/>
      <Specialist/>
      <Projects/>
      <Footer/>
    </div>
  )
}
