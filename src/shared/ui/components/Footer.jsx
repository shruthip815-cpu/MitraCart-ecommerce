
import React from 'react'

const Footer = () => {
  return (
    <div className='w-full bg-[#1B1715] border-t border-[#443831] px-4 py-6 sm:py-8'>
       <div className='flex w-full flex-col items-center gap-2 text-center'>
        <h1 className='font-semibold text-xl text-[#91A9BC]'>MitraCart</h1>
        <p className='text-xs sm:text-sm text-[#C5B9AF]'>© 2026 MitraCart • Built with React + Redux + TanStack Query</p>
      </div>
    </div>
  )
}

export default Footer

