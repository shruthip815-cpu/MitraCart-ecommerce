import React from 'react'
import {ShoppingBag,ShoppingBasket,ArrowRight,X} from 'lucide-react'
import {store} from '../../../../app/store/store.jsx'
import { useDispatch, useSelector } from 'react-redux' 
import CartItem from '../components/CartItem.jsx'
import { removeItemsFromCart } from '../../state/cartSlice.jsx'
import { useCart } from '../../hooks/CartHook.jsx'
import { useContext } from 'react'
import { CartContext } from '../../../../context/CartContext.jsx'

const CartPage = () => {
 let {cartItems} = useSelector((store)=>store.cart)
 let {removeAllItems,totalBill}=useCart()
 let {setIsCartOpen}=useContext(CartContext)
 let dispatch=useDispatch()

  return (
     <div className="fixed inset-0 z-50 flex h-screen w-full">

      {/* Left 70% - Transparent overlay */}
      <div className="w-[30%] sm:w-[50%] lg:w-[70%] bg-black/40 backdrop-blur-[3px]">
      </div>

      {/* Right 30% - Cart panel */}
      <div className="w-[70%] sm:w-[50%] lg:w-[30%] p-2 sm:p-4 h-full bg-[#1B1715] text-[#F0EAE3] overflow-y-auto flex flex-col [&::-webkit-scrollbar]:hidden [scrollbar-width:none]">
          <div className='flex flex-col gap-4 p-2 sm:p-4'>
                    <div className='flex items-center justify-between gap-2'>
                       <div className='flex gap-2 items-center min-w-0'>
                          <ShoppingBag color='#91A9BC' size={25}/>
                          <h1 className="text-xl sm:text-2xl font-bold">My Cart</h1>
                          {cartItems?.length>0 && <p className='text-[#91A9BC] border border-[#443831] px-2 rounded-xl text-sm'>{cartItems?.length} items</p>}
                       </div>
                       <div className='border border-[#443831] rounded-xl px-2 py-2 cursor-pointer shrink-0'><X size={15} onClick={()=>{
                    setIsCartOpen(false)
                    }}/></div>
                     </div>
                   <div className='w-full'><hr className='border-[#443831] w-full'/></div>
                 </div>
        {
            cartItems?.length ? (
            <div className='flex-1 min-h-0 flex flex-col justify-between pb-44'>
                 <div className='grid grid-cols-1 gap-2'>
              {
                cartItems?.map((val)=>{
                  return <CartItem key={val.id} cartItem={val}/>
                })
              }

                 </div>
               <div className='flex flex-col border-t-2 border-[#443831] gap-6 fixed bottom-0 right-0 bg-[#251E1A] w-[70%] sm:w-[50%] lg:w-[30%] p-3 sm:p-5 z-50'>
                 <div className='flex justify-between'>
                   <p className='text-[#91A9BC] font-semibold'>Total</p>
                   <p className='font-bold text-xl'>₹{totalBill()}</p>
                 </div>
                 <div className='flex flex-col relative items-center gap-2'>
                    <ArrowRight className='absolute right-8 sm:right-16 lg:right-36 bottom-12' color='#1B1715'/>
                    <button className='bg-[#91A9BC] rounded-xl px-1 py-2 w-full text-[#1B1715] font-bold cursor-pointer hover:bg-[#A7BAC9]'>Checkout</button>
                    <button onClick={()=>removeAllItems()} className='text-[#F0EAE3] bg-[#302722] rounded-2xl py-1 w-30 cursor-pointer hover:text-[#91A9BC]'>clear cart</button>
                 </div>

               </div>  
            </div>

             ) : 
            (<div className='flex flex-col gap-10'> 

                <div className='flex p-5 sm:p-10 flex-col gap-3 items-center text-center'>
                   <ShoppingBasket color="#91A9BC" size={40} /> 
                   <p className='font-semibold text-lg'>Your cart is empty</p>
                   <span className='text-[#C5B9AF]'>Looks like you haven't added anything to your cart yet. Let's find something you'll love!</span>
                   <button onClick={()=>{
                    setIsCartOpen(false)
                    }} className='bg-[#91A9BC] text-[#1B1715] font-medium rounded-xl px-3 py-2 cursor-pointer hover:bg-[#A7BAC9]'>Continue Shopping</button>
                 </div>
             </div>)
        }
      </div>

    </div>
  )
}

export default CartPage