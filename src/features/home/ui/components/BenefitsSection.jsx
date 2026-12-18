
import React from 'react'
import {Tag,Shield,Zap} from 'lucide-react'

const BenefitsSection = () => {
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 w-full'>
      <div className='border border-[#443831] bg-[#251E1A] text-[#91A9BC] rounded-xl flex gap-3 items-center px-4 sm:px-6 lg:px-10 py-4'>
        <Zap size={30} className='shrink-0'/>
        <div> 
             <p className='font-bold text-lg text-[#F0EAE3]'>Fast Delivery</p>
              <p className='text-sm text-[#C5B9AF]'>Free delivery on eligible orders.<br/>
          Shop more, save on shipping!</p>
        </div>
      </div>
      <div className='border border-[#443831] bg-[#251E1A] text-[#91A9BC] rounded-xl flex gap-3 items-center px-4 sm:px-6 lg:px-10 py-4'>
        <Shield size={30} className='shrink-0'/>
        <div>
            <p className='font-bold text-lg text-[#F0EAE3]'>Secure Payments</p>
            <p className='text-sm text-[#C5B9AF]'>Your payments are safe and secure.<br/>
        Enjoy worry-free checkout every time.</p>
        </div>
      </div>
      <div className='border border-[#443831] bg-[#251E1A] text-[#91A9BC] rounded-xl flex gap-3 items-center px-4 sm:px-6 lg:px-10 py-4 md:col-span-2 xl:col-span-1'>
        <Tag size={30} className='shrink-0'/>
        <div>
            <p className='font-bold text-lg text-[#F0EAE3]'>Best Prices</p>
             <p className='text-sm text-[#C5B9AF]'>Great products at prices you'll love.<br/>
         Shop smart and save more every day.</p>  
        </div>
      </div>
    </div>
  )
}

export default BenefitsSection
