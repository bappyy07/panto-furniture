import React, { useContext } from 'react'
import bannerImage from '../assets/banner.png'
import { FaSearch } from 'react-icons/fa'
import Tooltip from '../Component/Tooltip'
import { BsMoon, BsSun } from 'react-icons/bs'
import { ThemeContext } from '../Context/ThemeContext'
const Hero = () => {
  const {isdDarkMood , toggleTheme} = useContext(ThemeContext);
  

  return (
    <section className="h-screen relative bg-cover bg-center text-white container mx-auto max-w-screen-2xl " style={{ backgroundImage: `url(${bannerImage})` }}>
      <div className='md:pt-30 pt-24 text-center space-y-4 md:w-1/2 mx-auto px-2'>
        <h1 className='text-4xl lg:text-6xl font-medium lg:leading-tight leading-snug  '>Make your interior more minimalistic & modern. </h1>
        <p className='text-xl font-normal lg:w-1/2 mx-auto'>Turn your room with panto into a lot more minimalistic and modern with ease and speed.</p>

        {/* search field */}

      <div className='relative inline-block z-30'>
        <input type="text" placeholder='Search Furniture' className='w-full md:w-80 px-6 py-2 bg-white/15 rounded-full placeholder:text-white border border-gray-300 focus:outline-none' />
        <div className='absolute right-3 top-1/2 transform -translate-y-1/2 p-2 bg-[#e58411] rounded-full cursor-pointer'><FaSearch/></div>
      </div>
      </div>

      {/* bottom blur effect */}

      <div className='absolute inset-x-0 bottom-0 h-3/4 -mb-2 bg-linear-to-t from-white via-transparent to-transparent blur-sm'/>

      {/* hover button for displaing tooltip box */}


      <div className='hidden xl:block absolute bottom-26 left-18'>
        <Tooltip position="bottom"/>
      </div>

      <div className='hidden xl:block absolute bottom-32 left-96'>
        <Tooltip position="bottom"/>
      </div>

      <div className='hidden xl:block absolute bottom-26 right-[665px]'>
        <Tooltip position="bottom"/>
      </div>

      {/* dark nd light color switcher */}
      <div className='absolute bottom-28 right-20 z-40'>
        <button 
        onClick={toggleTheme}
        className='focus:outline-none font-bold text-lg p-5 bg-black rounded-full'>
          {
            isdDarkMood ? <BsSun className='text-yellow-400'/> : <BsMoon className='text-yellow-400'/>
          }
        </button>
      </div>
    </section>
  )
}

export default Hero