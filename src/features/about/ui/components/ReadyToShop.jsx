
import { ArrowRight } from 'lucide-react'
import React from 'react'

const ReadyToShop = ({navigate}) => {
  return (
    <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] flex justify-center rounded-xl py-8 sm:py-10 px-4 sm:px-6 w-full sm:w-[80%] lg:w-[60%] mx-auto'>
        <div className='flex flex-col gap-3 items-center text-center'>
            <h1 className='text-xl sm:text-2xl font-semibold text-[#91A9BC]'>Ready to shop?</h1>
            <p className='text-sm sm:text-base text-[#C5B9AF]'>Explore thousands of products at unbeatable prices.</p>
            <button onClick={()=>navigate("/main/products")} className='flex items-center gap-1 border rounded-xl px-2 py-2 cursor-pointer text-[#91A9BC] hover:text-[#F0EAE3] font-semibold text-sm sm:text-base transition-colors'>
              Browse Products<ArrowRight size={18}/>
            </button>
        </div>
    </div>
  )
}

export default ReadyToShop
