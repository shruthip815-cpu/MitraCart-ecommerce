
import { ShoppingCart } from 'lucide-react'
import React, { useContext } from 'react'
import { useCart } from '../../../cart/hooks/CartHook'
import {Star} from 'lucide-react'
import { CartContext } from '../../../../context/CartContext'
import {Check} from 'lucide-react'

const ProductCard = ({product,navigate}) => {
   let {addItems,cartItems}= useCart()
  let {setIsCartOpen}= useContext(CartContext)
  return (
    <div className='w-full max-w-60 mx-auto border border-[#443831] bg-[#302722] text-[#F0EAE3] rounded-2xl overflow-hidden '>
        <div onClick={()=>navigate(`/main/product/detail/${product.id}`)} className='w-full h-48 sm:h-52 md:h-60 bg-[#F0EFEB] p-2 relative rounded-t-2xl flex items-center justify-center cursor-pointer'>
           
            <img
                className='h-40 sm:h-44 md:h-50 w-40 max-w-full object-contain object-center transition-transform duration-300 ease-in-out hover:scale-110'
                src={product.image}
                loading='lazy'
            />
            
            <div className='absolute top-2 left-2 bg-[#91A9BC] rounded-xl px-2 py-1 flex items-center justify-center'>
                <span className='text-sm text-center text-[#1B1715]'>{product.category}</span>
            </div>
        </div>

        <div className='flex flex-col p-2 gap-4 sm:gap-6'>
            <div className=''>
                <p className='text-[#C5B9AF]'>{product.category}</p>
                <span className='text-[#F0EAE3] font-semibold text-base sm:text-lg'>{product.title}</span>
            </div>
            <div className='flex items-center gap-1 flex-wrap'>
                {
                    [1,2,3,4,5].map((val)=>(
                       <Star key={val} size={18} className={val<=Math.round(product.rating) ?  'fill-[#C9B58C] text-[#C9B58C]'
                          : 'text-[#91A9BC]'}/>
                    ))
                    
                }
                <p className='text-[#C5B9AF]'>({product.ratingCount})</p>
            </div>
            <hr className='border-[#443831]'/>
        </div>
        
        <div className='flex justify-between items-center gap-2 p-2'>
            <p className='truncate font-semibold text-base sm:text-lg'>₹{product.price}</p>
        
            {
                cartItems?.some((val)=>val.id==product.id) ? (<button onClick={(e)=>{
                addItems(product)
                setIsCartOpen(true)}} className='flex shrink-0 text-xs sm:text-sm font-semibold text-[#1B1715] items-center justify-center gap-1 rounded-xl bg-[#91A9BC] px-2 sm:px-3 py-2 cursor-pointer hover:bg-[#AFC1D0] hover:text-[#1B1715]'>
                <Check size={18}/>
                Added
            </button>) : (<button onClick={(e)=>{
                addItems(product)
                 setIsCartOpen(true)}} className='flex shrink-0 text-xs sm:text-sm font-semibold items-center justify-center gap-1 rounded-xl bg-[#251E1A] text-[#C5B9AF] border-[#443831] px-2 sm:px-3 py-2 cursor-pointer hover:bg-[#AFC1D0] hover:text-[#1B1715]'>
                <ShoppingCart  className='h-4 w-4'/>
                Add
            </button>)
            }
        </div>
    </div>
  )
}

export default ProductCard
