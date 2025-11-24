import React from 'react'
import btnIcon from "../assets/button-icon.png"
const Button = ({ text }) => {
  return (
    <button className='text-sm text-[#e58411] flex items-center gap-1 cursor-pointer'>
      {text}
      <img src={btnIcon} alt="btn icon" />
    </button>
  )
}

export default Button