import React from 'react'
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa'
import { Link } from 'react-router'

const Footer = () => {
  return (
    <footer className='bg-[#e3dbdb] text-black dark:bg-gray-800 dark:text-white pt-2 pb-5 mt-5'>
      <div className='max-w-screen-2xl container mx-auto px-8 py-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-6'>
        {/* logo nd details */}
        <div className='md:col-span-2'>
          <h2 className='text-2xl font-bold mb-4 hover:text-[#e58411]'><Link to="/">Panto</Link></h2>
          <p className='md:mr-12'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. At vero harum itaque exercitationem! .</p>
        </div>
        {/* services */}
        <div>
          <h3 className='text-xl font-semibold mb-4 text-[#e58411]'>Services</h3>
          <ul className='space-y-2'>
            <li className='mb-2'><Link to="/" className='hover:text-[#e58411]'>Email marketing</Link></li>
            <li className='mb-2'><Link to="/about" className='hover:text-[#e58411]'>Campaigns</Link></li>
            <li className='mb-2'><Link to="/about" className='hover:text-[#e58411]'>Branding</Link></li>
          </ul>
        </div>

        {/* furniture */}
        <div>
          <h3 className='text-xl font-semibold mb-4 text-[#e58411]'>Furniture</h3>
          <ul className='space-y-2'>
            <li className='mb-2'><Link to="/" className='hover:text-[#e58411]'>Beds</Link></li>
            <li className='mb-2'><Link to="/about" className='hover:text-[#e58411]'>Chairs</Link></li>
            <li className='mb-2'><Link to="/about" className='hover:text-[#e58411]'>All</Link></li>
          </ul>
        </div>
        {/* follow us */}
        <div>
          <h3 className='text-xl font-semibold mb-4 text-[#e58411]'>Follow us</h3>
          <ul className='space-y-2'>
            <li className='mb-2'><Link to="/" className='hover:text-[#e58411] flex items-center space-x-2'>
            <FaFacebook/> <span>facebook</span>
            </Link></li>
            <li className='mb-2'><Link to="/about" className='hover:text-[#e58411] flex items-center space-x-2'>
            <FaTwitter/> <span>twitter</span>
            </Link></li>
            <li className='mb-2'><Link to="/about" className='hover:text-[#e58411] flex items-center space-x-2'>
            <FaInstagram/> <span>instagram</span>
            </Link></li>
          </ul>
        </div>
      </div>

      {/* copy right */}
      <div className='mt-12 max-screen-2xl container mx-auto px-8 py-6 flex flex-col sm:flex-row sm:justify-between sm:items-center sm:text-center gap-4 text-left text-black dark:bg-gray-800 dark:text-white border-t pt-4 border-gray-700'>
        <p>Copyright &copy; {new Date().getFullYear()}</p>
        <div className='flex items-center gap-4'>
          <Link to="/" className='hover:text-[#e58411] mr-4'>Privacy Policy</Link>
          <Link to="/about" className='hover:text-[#e58411]'>Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  )
}

export default Footer