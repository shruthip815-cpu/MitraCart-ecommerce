import { Zap } from 'lucide-react';

const BrandSection = () => {
  return (
    <div className='p-4 sm:p-8 md:p-14 font-syne flex flex-col gap-10 md:gap-20'>

        <div className='flex gap-4'>
          <div className='bg-[#91A9BC] rounded-xl w-8 p-1 flex items-center justify-center'><Zap className='text-[#1B1715] fill-[#1B1715] w-5 h-4'></Zap></div>
         <p className='text-2xl font-semibold text-[#F0EAE3]'>Mitra<span className='text-[#91A9BC]'>Cart</span></p>
       </div>
        <div className='flex flex-col gap-8 sm:gap-10'>
          <div className='flex flex-col gap-5'>
          <p className='text-[#91A9BC]'>WELCOME BACK</p>
          <h1 className='text-4xl sm:text-5xl font-bold leading-tight text-[#F0EAE3]'>Shop the future.
          <span className='text-[#91A9BC]'>Today.</span></h1>
         <p className='text-[#C5B9AF]'>Thousands of products, lightning-fast delivery, and<br className='hidden sm:block'/> prices that make your wallet happy.</p>
          </div>

        <div className='grid grid-cols-3 gap-2 sm:gap-4'>
           <div className='border border-[#443831] rounded-2xl py-3 sm:py-4 text-center bg-[#251E1A]'>
             <h3 className='text-[#91A9BC] text-lg sm:text-xl'>20K+</h3>
             <p className='text-[#C5B9AF] text-xs sm:text-base'>Products</p>
           </div>
           <div className='border border-[#443831] rounded-2xl py-3 sm:py-4 text-center bg-[#251E1A]'>
            <h3 className='text-[#91A9BC] text-lg sm:text-xl'>50K+</h3>
            <p className='text-[#C5B9AF] text-xs sm:text-base'>Users</p>
           </div>
           <div className='border border-[#443831] rounded-2xl py-3 sm:py-4 text-center bg-[#251E1A]'>
             <h3 className='text-[#91A9BC] text-lg sm:text-xl'>4.9</h3>
             <p className='text-[#C5B9AF] text-xs sm:text-base'>Rating</p>
           </div>
         </div>
        </div>
    </div>
  )
}

export default BrandSection