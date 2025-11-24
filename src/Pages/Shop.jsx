import React from 'react'
import bannerImage from '../assets/banner.png'
import Products from './Products'
const Shop = () => {
  return (
    <section className='min-h-screen '>
      {/* banner */}
      <div className='w-full h-[400px] bg-cover bg-center flex items-center justify-center text-white' style={{ backgroundImage: `url(${bannerImage})`}}>
        <h1 className='text-4xl font-bold'>Shop Our Products</h1>
      </div >

      <Products headline="What's Your Choice?" />
    </section>
  )
}

export default Shop