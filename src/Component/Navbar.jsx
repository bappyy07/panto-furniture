import React, { useContext, useEffect, useState } from 'react';
import { NavLink } from 'react-router';
import { FaBars, FaShoppingBag, FaTimes } from 'react-icons/fa'; // Using React Icons for hamburger menu
import { CartContext } from '../Context/CartContext';

const navItems = [
  { path: '/', label: 'Furniture' },
  { path: '/shop', label: 'Shop' },
  { path: '/about', label: 'About Us' },
  { path: '/contact', label: 'Contact' },
];

// Reusable NavItems component with map function
const NavItems = ({ toggleMenu }) => {
  return (
    <ul className="flex flex-col md:flex-row items-center md:space-x-8 gap-8">
      {navItems.map((item, index) => (
        <li key={index} onClick={toggleMenu}>
          <NavLink
            to={item.path}
            className={({ isActive }) => isActive ? 'text-[#e58411] font-bold' : 'hover:text-[#e58411]'}
          >
            {item.label}
          </NavLink>
        </li>
      ))}
    </ul>
  );
};


const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false); // State to toggle mobile menu
  const [isScrolled, setIsScrolled] = useState(false); // State to track scroll position



  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen); // Correctly toggle menu state
  };
  // Handle scroll to change navbar style
  useEffect(()=>{
    const handleScroll = () => {
      if(window.scrollY > 50){
        setIsScrolled(true);
      }else{
        setIsScrolled(false);
      }
    }
    window.addEventListener('scroll', handleScroll);
    return ()=>{
      window.removeEventListener('scroll', handleScroll);
    }
  },[])

  // cart items for context
  const { cartCount } = useContext(CartContext);


  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition  duration-300 ease-in-out ${isScrolled ? "bg-white shadow-md dark:text-black" : "bg-transparent text-white"}`}>
      <nav className="max-w-screen-2xl container mx-auto py-6 px-4 flex justify-between items-center">
        <NavLink to="/" className="font-bold">Panto</NavLink>

        {/* Hamburger Icon for Mobile */}
        <div className="md:hidden text-xl cursor-pointer" onClick={toggleMenu}>
          {isMenuOpen ? null : <FaBars />}
        </div>

        {/* Desktop Nav Items */}
        <div className="hidden md:flex">
          <NavItems />
        </div>

        {/* Mobile Menu */}
        <div className={`fixed top-0 left-0 w-full h-screen bg-black bg-opacity-80 flex flex-col items-center justify-center space-y-8 text-white transition-transform transform ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'} md:hidden`}>
          <div className="absolute top-4 right-4 text-xl cursor-pointer" onClick={toggleMenu}>
            <FaTimes />
          </div>
          <NavItems toggleMenu={toggleMenu} />
        </div>

        <div className="hidden md:block relative cursor-pointer">
          <FaShoppingBag className="text-xl" />
          <sup className="absolute top-0 -right-2 bg-[#e58411] text-white font-bold rounded-full w-5 h-5 flex items-center justify-center text-sm">
            {cartCount}
          </sup>
        </div>
      </nav>
    </header>
  )
}

export default Navbar