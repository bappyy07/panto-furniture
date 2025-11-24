import React, { useContext } from 'react'
import { getImgUrl } from '../Utilities/getImageUrl'
import Rating from '../Component/Rating'
import { FiPlus } from 'react-icons/fi'
import { CartContext } from '../Context/CartContext'


const ProductsCard = ({product}) => {
  const {addToCart} = useContext(CartContext);
  return (
    <div>
      <div className='bg-[#fafafa]'>
        <img src={getImgUrl(`${product.imageUrl}`)} alt="" />
      </div>

      <div className='p-6 bg-white dark:bg-black shadow-sm'>
        <h4 className='text-black dark:text-[#e58411] mb-1'>{product.category}</h4>
        <h3 className='font-semibold text-xl mb-2 text-amber-500'>{product.name}</h3>
        <Rating rating={product.rating}/>

        <div className='mt-5 flex justify-between items-center'>
          <p className='text-[#1e1e1e] dark:text-white  font-bold text-lg '><sup>$</sup> <span>{product.price}</span></p>
          <button
          onClick={() => addToCart(product)}
          className='bg-[#1e1e1e] hover:bg-black/65 p-2 rounded-full text-white '>
            <FiPlus/>
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductsCard