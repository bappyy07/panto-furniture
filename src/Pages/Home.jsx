import React from 'react'
import Hero from './Hero'
import WhyChoose from './WhyChoose'
import Products from './Products'
import Experiences from './Experiences'
import Material from './Material'
import Testimonial from './Testimonial'

const Home = () => {
  return (
    <>
      <Hero/>
      <WhyChoose/>
      <Products headline="Best Selling Products."/>
      <Experiences/>
      <Material/>
      <Testimonial/>
    </>
  )
}

export default Home