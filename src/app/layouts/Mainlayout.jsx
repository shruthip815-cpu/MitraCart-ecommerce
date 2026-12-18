import React , { useContext }  from 'react'
import {useSelector} from 'react-redux'
import {Outlet} from 'react-router-dom'
import CartPage from '../../features/cart/ui/pages/cartPage'
import NavBar from '../../shared/ui/components/NavBar'
import { CartContext, CartProvider } from '../../context/CartContext'

const Mainlayout = () => {
  let {user}= useSelector((state)=>state.auth)
  const { isCartOpen,setIsCartOpen}=useContext(CartContext) 
  console.log(isCartOpen)
  return (
      <div className='bg-[#1B1715] text-[#F0EAE3] min-h-screen w-full'>
        <NavBar user={user} />
        <div><Outlet /></div>
         { isCartOpen && <CartPage  onClose={() => setIsCartOpen(false)} />}
      </div>



  )
}

export default Mainlayout

