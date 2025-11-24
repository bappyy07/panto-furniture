import React from 'react'
import Button from '../Component/Button'
import materialsOne from "../assets/material1.png"
import materialsTwo from "../assets/material2.png"
import materialsThree from "../assets/material3.png"

const Material = () => {
  return (
     <section className='max-w-screen-2xl container mx-auto px-4 py-6 my-24 flex flex-col md:flex-row items-center md:gap-20 gap-8 justify-between'>
    
          <div className='md:w-1/2 mx-auto'>
            <h3 className='text-lg font-semibold text-[#e58411] mb-4 uppercase'>Materials</h3>
            <h2 className='capitalize text-4xl font-bold lg:w-1/2 mb-4'>very serious materials for making furniture</h2>
            <p className='text-[#1e1e1e] dark:text-[#e58411] mb-5 lg:w-2/3'>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Beatae atque deserunt officia inventore labore voluptate incidunt id. Voluptatibus fuga quasi iure doloribus, adipisci laboriosam quis sit delectus velit exercitationem aut?</p>
    
            <Button text='More info'/>
    
          </div>

          <div className='md:w-1/2 grid grid-cols-2 md:grid-cols-3 md:items-end items-center '>
            <div>
              <img src={materialsOne} alt=""className=' ' />
              <img src={materialsTwo} alt=""className=' ' />
            </div>

            <div className='md:col-span-2 col-span-1'>
              <img src={materialsThree} alt=""className='w-full md:h-[541] ' />
            </div>
          </div>
        </section>
  )
}

export default Material