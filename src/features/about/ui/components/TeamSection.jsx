
import React from 'react'

const TeamSection = () => {
  return (
    <div className='flex flex-col items-center gap-7 w-full'>
        <h1 className='text-2xl sm:text-3xl font-bold text-[#91A9BC] text-center'>Meet The Team</h1>

        <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 w-full'>

          <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex flex-col gap-2 rounded-xl w-full p-4 sm:p-5 items-center'>
            <div className='border border-[#443831] bg-[#302722] text-[#91A9BC] px-4 py-3 rounded-xl shrink-0'>
              <p>A</p>
            </div>
            <div className='flex flex-col items-center text-center'>
              <p className='font-bold text-lg'>Aryan Shah</p>
              <p className='font-semibold text-sm text-[#C5B9AF]'>Founder & CEO</p>
            </div>
          </div>

          <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex flex-col rounded-xl w-full p-4 sm:p-5 gap-2 items-center'>
            <div className='border border-[#443831] bg-[#302722] text-[#91A9BC] px-4 py-3 rounded-xl shrink-0'>
              <p>P</p>
            </div>
            <div className='flex flex-col items-center text-center'>
              <p className='font-bold text-lg'>Priya Mehta</p>
              <p className='font-semibold text-sm text-[#C5B9AF]'>Head of Product</p>
            </div>
          </div>

          <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex flex-col rounded-xl w-full p-4 sm:p-5 gap-2 items-center'>
            <div className='border border-[#443831] bg-[#302722] text-[#91A9BC] px-4 py-3 rounded-xl shrink-0'>
              <p>R</p>
            </div>
            <div className='flex flex-col items-center text-center'>
              <p className='font-bold text-lg'>Rohan Verma</p>
              <p className='font-semibold text-sm text-[#C5B9AF]'>Lead Engineer</p>
            </div>
          </div>

          <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex flex-col rounded-xl w-full p-4 sm:p-5 gap-2 items-center'>
            <div className='border border-[#443831] bg-[#302722] text-[#91A9BC] px-4 py-3 rounded-xl shrink-0'>
              <p>S</p>
            </div>
            <div className='flex flex-col items-center text-center'>
              <p className='font-bold text-lg'>Sneha Kapoor</p>
              <p className='font-semibold text-sm text-[#C5B9AF]'>Design Director</p>
            </div>
          </div>

        </div>
    </div>
  )
}

export default TeamSection
