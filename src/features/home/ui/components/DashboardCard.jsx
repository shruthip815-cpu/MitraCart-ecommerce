
import React from 'react'
import {TrendingUp,Star,Package,Tag} from 'lucide-react'

const DashboardCard = ({cartItems,totalBill,productsCategory}) => {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 w-full'>
      <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex gap-4 rounded-xl w-full p-4 sm:p-5 items-center'>
        <div className='border border-[#443831] bg-[#302722] text-[#91A9BC] p-2 rounded-2xl shrink-0'>
          <Package size={25}/>
        </div>
        <div>
          <p className='font-bold text-2xl'>{cartItems?.length}</p>
          <p className='font-semibold'>Cart Items </p>
          <p className='font-thin text-[#C5B9AF]'>In your bag</p>
        </div>
      </div>    
      <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex rounded-xl w-full p-4 sm:p-5 gap-4 items-center'>
        <div className='border border-[#443831] bg-[#302722] p-2 rounded-2xl shrink-0'>
          <TrendingUp size={25} color='#91A9BC'/>
        </div>
        <div>
          <p className='font-bold text-2xl'>{totalBill()}</p>
          <p className='font-semibold'>Cart Value </p>
          <p className='font-thin text-[#C5B9AF]'>Ready to checkout</p>
        </div>
      </div>
      <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex rounded-xl w-full p-4 sm:p-5 gap-4 items-center'>
        <div className='border border-[#443831] bg-[#302722] text-[#C9B58C] p-2 rounded-2xl shrink-0'>
          <Star size={25}/>
        </div>
        <div>
          <p className='font-bold text-2xl'>5</p>
          <p className='font-semibold'>Top Products</p>
          <p className='font-thin text-[#C5B9AF]'>Highly rated</p>
        </div>
      </div>
      <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex rounded-xl w-full p-4 sm:p-5 gap-4 items-center'>
        <div className='border border-[#443831] bg-[#302722] text-[#91A9BC] p-2 rounded-2xl shrink-0'>
          <Tag size={25}/>
        </div>
        <div>
          <p className='font-bold text-2xl'>{productsCategory?.length}</p>
          <p className='font-semibold'>Categories</p>
          <p className='font-thin text-[#C5B9AF]'>To explore</p>
        </div>
      </div>
    </div>
  )
}

export default DashboardCard
