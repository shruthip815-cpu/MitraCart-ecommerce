
import React from 'react'
import {Truck,Star,ShieldCheck,HeartHandshake} from 'lucide-react'

const OurValues = () => {
  return (
    <div className='flex flex-col items-center gap-7 w-full'>
        <h1 className='text-2xl sm:text-3xl font-bold text-[#91A9BC] text-center'>What We Stand For</h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 w-full'>
          
          <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex gap-4 sm:gap-6 rounded-xl w-full p-4 sm:p-5 items-center hover:border-[#91A9BC]'>
            <div className='border border-[#443831] bg-[#302722] text-[#91A9BC] p-2 rounded-2xl shrink-0'>
              <ShieldCheck size={25}/>
            </div>
            <div className='flex flex-col gap-1'>
              <p className='font-bold text-lg sm:text-xl'>Trust</p>
              <p className='font-semibold text-xs sm:text-sm text-[#C5B9AF]'>Every product is verified for quality and authenticity <br/> before listing.</p>
            </div>
          </div>

          <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex rounded-xl w-full p-4 sm:p-5 gap-4 sm:gap-6 items-center hover:border-[#91A9BC]'>
            <div className='border border-[#443831] bg-[#302722] text-[#91A9BC] p-2 rounded-2xl shrink-0'>
              <Truck size={25}/>
            </div>
            <div className='flex flex-col gap-1'>
              <p className='font-bold text-lg sm:text-xl'>Speed</p>
              <p className='font-semibold text-xs sm:text-sm text-[#C5B9AF]'>We obsess over delivery times so your orders arrive<br/> when promised.</p>
            </div>
          </div>

          <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex rounded-xl w-full p-4 sm:p-5 gap-4 sm:gap-6 items-center hover:border-[#91A9BC]'>
            <div className='border border-[#443831] bg-[#302722] text-[#91A9BC] p-2 rounded-2xl shrink-0'>
              <HeartHandshake size={25}/>
            </div>
            <div className='flex flex-col gap-1'>
              <p className='font-bold text-lg sm:text-xl'>Community</p>
              <p className='font-semibold text-xs sm:text-sm text-[#C5B9AF]'>Built around real customer feedback, not just business<br/> metrics.</p>
            </div>
          </div>

          <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex rounded-xl w-full p-4 sm:p-5 gap-4 sm:gap-6 items-center hover:border-[#91A9BC]'>
            <div className='border border-[#443831] bg-[#302722] text-[#91A9BC] p-2 rounded-2xl shrink-0'>
              <Star size={25}/>
            </div>
            <div className='flex flex-col gap-1'>
              <p className='font-bold text-lg sm:text-xl'>Quality</p>
              <p className='font-semibold text-xs sm:text-sm text-[#C5B9AF]'>We curate the best — no filler, no junk, just great<br/> products.</p>
            </div>
          </div>

        </div>
    </div>
  )
}

export default OurValues

