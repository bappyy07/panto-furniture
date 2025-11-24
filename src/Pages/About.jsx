import React from 'react'
import aboutBanner from '../assets/about-background.jpg'
import Experiences from '../Pages/Experiences'
const About = () => {
  return (
    <section>
      {/* banner */}
      <div className='w-full h-[400px]  bg-no-repeat bg-cover flex items-center justify-center text-white' style={{backgroundImage: `url(${aboutBanner})`}}>
        <h1 className='text-5xl font-bold underline'>About Us</h1>
      </div>

      <Experiences />
    </section>
  )
}

export default About