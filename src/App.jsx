import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Partners from './components/Partners'
import About from './components/About'
import Highlight from './components/Highlight'
import Contact from './components/Contact'
import Pricing from './components/Pricing'
import Updates from './components/Updates'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function App() {

  return (
    <>
      <div className='container mx-auto px-4'>
        <Navbar />
        <Hero />
        <Partners />
        <About />
        <Highlight />
        <Contact />
        <Pricing />
        <Updates />
        <FAQ />
        <Footer />
      </div>
    </>
  )
}

export default App