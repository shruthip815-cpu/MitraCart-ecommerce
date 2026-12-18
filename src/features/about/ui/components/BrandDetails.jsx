
import React from 'react'
import {Star,Package,Zap,Users,Truck} from 'lucide-react'

const BrandDetails = () => {
  return (
    <div className='flex flex-col gap-10 sm:gap-15 justify-center w-full p-3'>
      <div className='flex flex-col items-center gap-3 text-center'>
        <div className='border border-[#443831] bg-[#251E1A] text-[#91A9BC] rounded-3xl px-4 py-4 animate-bounce '>
          <Zap  size={30}/>
        </div>
        <h1 className='text-[#91A9BC] text-2xl sm:text-3xl font-bold'>About MitraCart</h1>
        <div className='text-[#C5B9AF] text-sm sm:text-base px-2 max-w-3xl'>
            <p>MitraCart is a modern e-commerce platform built to make online shopping simple, convenient, and enjoyable</p>
            <p className='flex justify-center'> — bringing quality products and a better shopping experience to everyone.</p>
        </div>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 w-full'>
        <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex flex-col gap-2 rounded-xl w-full p-4 sm:p-5 items-center'>
          <Package size={35} className='text-[#91A9BC]'/>
          <p className='font-bold text-2xl text-[#91A9BC]'>20K+</p>
          <p className='font-semibold text-sm'>Products</p>
        </div>

        <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex flex-col rounded-xl w-full p-4 sm:p-5 gap-2 items-center'>
          <Users size={35} className='text-[#91A9BC]'/>
          <p className='font-bold text-2xl text-[#91A9BC]'>50K+</p>
          <p className='font-semibold text-sm'>Happy Customers</p>
        </div>

        <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex flex-col rounded-xl w-full p-4 sm:p-5 gap-2 items-center'>
          <Star size={25} className='text-[#91A9BC]'/>
          <p className='font-bold text-2xl text-[#91A9BC]'>4.9</p>
          <p className='font-semibold text-sm'>Avg Rating</p>
        </div>

        <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex flex-col rounded-xl w-full p-4 sm:p-5 gap-2 items-center'>
          <Truck size={25} className='text-[#91A9BC]'/>
          <p className='font-bold text-2xl text-[#91A9BC]'>99%</p>
          <p className='font-semibold text-sm'>On-time Delivery</p>
          <div></div>
        </div>
      </div>
    </div>
  )
}

export default BrandDetails
