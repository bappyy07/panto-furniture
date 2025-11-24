import React from 'react'
import Button from '../Component/Button'

const WhyChoose = () => {
  return (
    <section className='max-w-screen-2xl container mx-auto px-4 py-6'>
      <div className='my-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-center gap-8 md:gap-12 text-left'>
        <div>
          <h2 className='text-4xl font-bold '>Why <br /> Choose Us</h2>
        </div>
        <div>
          <h3 className='text-2xl font-semibold mb-3'>Luxury facilities</h3>
          <p className='text-base mb-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim corporis ab aliquid. Unde eligendi beatae at illum alias ea numquam.</p>
          <Button text="More Info"/>
        </div>
        <div>
          <h3 className='text-2xl font-semibold mb-3'>Affordable Price</h3>
          <p className='text-base mb-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim corporis ab aliquid. Unde eligendi beatae at illum alias ea numquam.</p>
          <Button text="More Info"/>
        </div>
        <div>
          <h3 className='text-2xl font-semibold mb-3'>Many Choices</h3>
          <p className='text-base mb-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim corporis ab aliquid. Unde eligendi beatae at illum alias ea numquam.</p>
          <Button text="More Info"/>
        </div>
      </div>

    </section>
  )
}

export default WhyChoose