import React from 'react'
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import ServicesLine from '../components/ServicesLine'
import AboutUs from '../components/AboutUs'
import Connection from '../components/Connection'
import Contacts from '../components/Contacts'
import Navbar from '../components/Navbar'

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <section id='about'>
        <AboutUs />
      </section>
      <About />
      <ServicesLine />
      <section id='services'>
        <Services />
      </section>
      <Connection />
      <section id='contacts'>
        <Contacts />
      </section>
    </>
  )
}

export default Home
