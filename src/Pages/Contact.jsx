import React from 'react'
import contactImg from '../assets/contact-background.jpg'
import Material from '../Pages/Material'
import Testimonials from '../Pages/Testimonial'
const Contact = () => {
  return (
    <section>
      {/* banner */}
      <div className='w-full h-[400px]  bg-no-repeat bg-cover flex items-center justify-center text-white' style={{backgroundImage: `url(${contactImg})`}}>
        <h1 className='text-5xl font-bold underline'>Contact Us</h1>
      </div>

      <Material />
      <Testimonials />
    </section>
  )
}

export default Contact