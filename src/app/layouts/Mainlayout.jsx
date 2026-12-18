import React , { useContext }  from 'react'
import {useSelector} from 'react-redux'
import {Outlet} from 'react-router-dom'
import NavBar from '../../shared/ui/components/NavBar'
import { CartContext } from '../../context/CartContext'
const CartPage = lazy(() =>
  import('../../features/cart/ui/pages/cartPage')
)
const Mainlayout = () => {
  let {user}= useSelector((state)=>state.auth)
  const { isCartOpen,setIsCartOpen}=useContext(CartContext) 
  console.log(isCartOpen)
  return (
      <div className='bg-[#1B1715] text-[#F0EAE3] min-h-screen w-full'>
        <NavBar user={user} />
        <div><Outlet /></div>
         { isCartOpen && ( <Suspense fallback={<p>Loading cart...</p>}>
    <CartPage onClose={() => setIsCartOpen(false)} />
  </Suspense>)}
      </div>



  )
}

export default Mainlayout

