
import { useContext } from 'react'
import {NavLink} from "react-router-dom"
import {Zap,ShoppingCart,LogOut} from "lucide-react"
import { useAuth } from '../../../features/auth/hooks/authHooks'
import { CartContext } from '../../../context/CartContext'



const NavBar = ({user}) => {
 let {logoutUser}= useAuth()
 let {setIsCartOpen}=useContext(CartContext)
  return (
    
<div className='border-b border-[#443831] bg-[#1B1715] font-syne text-[#F0EAE3] flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0 px-4 sm:px-6 md:px-8 lg:px-20 py-3'>

  <div className='flex items-center gap-3'>
    <div className='bg-[#91A9BC] rounded-xl w-8 h-8 flex items-center justify-center'>
      <Zap className='text-[#1B1715] fill-[#1B1715] w-5 h-4' />
    </div>
    <p className='text-2xl font-semibold'>Mitra<span className='text-[#91A9BC]'>Cart</span></p>
  </div>

  <div className='flex items-center justify-center flex-wrap gap-5 md:gap-8'>
    <NavLink className={({isActive}) => isActive ? "text-[#91A9BC] font-semibold" : "text-[#C5B9AF] hover:text-[#91A9BC]"} to={"/main"} end>Home</NavLink>
    <NavLink className={({isActive}) => isActive ? "text-[#91A9BC] font-semibold" : "text-[#C5B9AF] hover:text-[#91A9BC]"} to={"/main/products"}>Shop</NavLink>
    <NavLink className={({isActive}) => isActive ? "text-[#91A9BC] font-semibold" : "text-[#C5B9AF] hover:text-[#91A9BC]"} to={"/main/about"}>About</NavLink>
  </div>

  <div className='flex items-center justify-center flex-wrap gap-3 md:gap-4'>
    <div className='flex items-center gap-2 border border-[#443831] h-10 px-3 py-2 rounded-lg bg-[#251E1A]'>
      <div className='rounded-xl w-8 h-7 text-[#1B1715] bg-[#91A9BC] flex items-center justify-center'>{user?.displayName?.[0]?.toUpperCase()}</div>
      <h3 className='text-sm sm:text-base'>{user?.displayName}</h3>
    </div>

    <div className='border border-[#443831] bg-[#251E1A] flex items-center px-2 h-10 rounded-lg'>
      <ShoppingCart onClick={()=>setIsCartOpen(true)} className='w-7 h-5 text-[#91A9BC] cursor-pointer hover:text-[#A7BAC9]'/>
    </div>

    <div className='border border-[#443831] bg-[#251E1A] flex items-center px-2 h-10 rounded-lg'>
      <LogOut onClick={()=>logoutUser()} className='w-7 h-5 text-[#91A9BC] cursor-pointer hover:text-[#A7BAC9]'/>
    </div>
  </div>

</div>

  )
}

export default NavBar
