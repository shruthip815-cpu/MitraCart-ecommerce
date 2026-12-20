
import { ArrowRight } from 'lucide-react'

const AboutBrand = ({navigate,user}) => {
    
    return (
        <div className='border border-[#443831] bg-[#251E1A] text-[#F0EAE3] py-8 sm:py-10 px-4 sm:px-8 md:px-14 rounded-3xl font-syne w-full'>
            <div className='flex flex-col sm:flex-row justify-between gap-8'>
                <div className='flex flex-col gap-5'>
                    <p className='text-[#91A9BC] font-thin'>✦ CURATED JUST FOR YOU</p>

                    <h1 className='text-3xl sm:text-4xl md:text-5xl'>
                        WELCOME BACK,<br />
                        <span className='text-[#91A9BC]'>{user.displayName.slice(0, 4)}!</span>
                    </h1>

                    <p className='text-[#C5B9AF]'>
                       Explore a world of exciting finds.
                       Shop the latest in fashion, tech,<br className='hidden md:block'/>
                       home essentials, and more.
                    </p>

                    <div className='flex flex-wrap items-center gap-3'>
                        <button onClick={()=>navigate("/main/products")} className='bg-[#91A9BC] text-[#1B1715] px-3 py-2 rounded-xl cursor-pointer hover:bg-[#A7BAC9] flex items-center gap-2'>
                            Shop Now <ArrowRight size={12}  />
                        </button>

                        <button onClick={()=>navigate("/main/products")} className='bg-[#302722] border border-[#443831] text-[#F0EAE3] px-3 py-2 rounded-xl cursor-pointer hover:border-[#91A9BC]'>
                            View All Products
                        </button>
                    </div>
                </div>

                <div className='flex flex-row sm:flex-col justify-around gap-3 sm:gap-4'>
                    <div className='border border-[#443831] bg-[#302722] rounded-xl flex flex-col items-center justify-center px-3 py-5 sm:py-6 flex-1'>
                        <h2 className='font-bold text-3xl sm:text-4xl text-[#91A9BC]'>20+</h2>
                        <p className='text-[#C5B9AF] text-xs sm:text-sm text-center'>Products Available</p>
                    </div>
                    
                    <div className='border border-[#443831] bg-[#302722] rounded-xl flex flex-col items-center justify-center px-3 py-5 sm:py-6 flex-1'>
                        <h2 className='font-bold text-xl sm:text-2xl text-[#91A9BC]'>Free</h2>
                        <p className='text-[#C5B9AF] text-xs sm:text-sm text-center'>Delivery on ₹999+</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default AboutBrand

