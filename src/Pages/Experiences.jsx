import React from 'react'
import experincesImg from "../assets/expricences.png"
import Button from '../Component/Button'
const Experiences = () => {
  return (
    <section className='max-w-screen-2xl container mx-auto px-4 py-6 my-24 flex flex-col md:flex-row items-center md:gap-20 gap-8 justify-between'>
      <div className='md:w-1/2 md:h-[541]'>
        <img src={experincesImg} alt=""className='h-full w-full ' />
      </div>

      <div className='md:w-1/2 mx-auto'>
        <h3 className='text-lg font-semibold text-[#e58411] mb-4'>EXPERINCES</h3>
        <h2 className='capitalize text-4xl font-bold lg:w-1/2 mb-4'>We provide you the best experiences</h2>
        <p className='text-[#1e1e1e] dark:text-[#e58411] mb-5 lg:w-2/3'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae atque deserunt officia inventore labore voluptate incidunt id. Voluptatibus fuga quasi iure doloribus, adipisci laboriosam quis sit delectus velit exercitationem aut?</p>

        <Button text='More info'/>

      </div>
    </section>
  )
}

export default Experiences