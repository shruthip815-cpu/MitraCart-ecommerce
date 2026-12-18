import React from 'react'
import {Trash} from 'lucide-react'
import { useDispatch } from 'react-redux'
import { decrement, increment, removeItemsFromCart, removeOneItem } from '../../state/cartSlice'
import { useCart } from '../../hooks/CartHook'

const CartItem = ({cartItem}) => {
  let dispatch=useDispatch()
  let {removeItem,incrementQuantity,decrementQuantity}=useCart()

  return (
   <div className='border border-[#443831] rounded-2xl overflow-hidden bg-[#251E1A]'>
           <div className='p-2 flex gap-2 sm:gap-3'>
             <div className='h-16 w-16 sm:h-20 sm:w-20 shrink-0 flex items-center relative rounded-xl bg-[#F0EFEB]'>
               <img className='h-[80%] w-full object-contain object-center' src={cartItem?.image} alt=''/>
             </div>
           <div className='flex flex-col p-1 sm:p-2 gap-2 min-w-0 flex-1'>
               <div className='min-w-0'>
                   <p className='text-[#F0EAE3] font-semibold text-sm sm:text-base break-words'>{cartItem?.title}</p>
                   <span className='text-[#91A9BC] font-bold'>₹ {cartItem?.price*cartItem?.quantity}</span>
                   <p className='text-[#C5B9AF] text-sm font-semibold'>₹{cartItem?.price} each</p>
               </div> 
              <div className='flex justify-between items-center gap-2'>
                 <div className='flex gap-2 items-center'>
                     <button disabled={cartItem?.quantity===1} onClick={()=>decrementQuantity(cartItem?.id)} className='border border-[#443831] text-[#91A9BC] rounded px-2 py-1 disabled:opacity-40'>-</button>
                     <span className='text-[#F0EAE3]'>{cartItem?.quantity}</span>
                     <button onClick={()=>incrementQuantity(cartItem?.id)} className='border border-[#443831] text-[#91A9BC] rounded px-2 py-1'>+</button>
                 </div>
                 <Trash onClick={()=>removeItem(cartItem?.id)} size={20} color='#91A9BC' className='shrink-0'/>
             </div>    
           </div>

       </div> 
      </div>
  )
}

export default CartItem