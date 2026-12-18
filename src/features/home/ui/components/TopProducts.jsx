import { ArrowRight, ShoppingBag, Star, Zap } from 'lucide-react'
import React from 'react'
import { useCart } from '../../../cart/hooks/CartHook'

const TopProducts = ({newData,setFeatured,navigate,addItems}) => {
   const topRated=[...newData].sort((a,b)=>b.rating-a.rating)
   const newArrivals=[...newData].sort((a,b)=>b.createdAt?.toMillis()-a.createdAt?.toMillis())

  return (
    <div className='flex flex-col lg:flex-row justify-between gap-5 lg:gap-10 w-full'>
      <div className='bg-[#251E1A] text-[#F0EAE3] w-full lg:w-[50%] flex flex-col gap-5 rounded-xl border border-[#443831] p-3 sm:p-5'>
         <div className='flex justify-between items-center gap-2'>
           <p className='font-bold text-lg sm:text-xl flex items-center gap-2'>
            <Star className='text-[#C9B58C]'/>Top Rated</p>
           <p onClick={()=>{
            setFeatured("Top Rated")
            navigate("/main/products",{state:{featured:"Top Rated"}})
            }} className='flex items-center text-sm gap-1 cursor-pointer text-[#91A9BC]'>View All<ArrowRight size={15}/></p>
         </div>
         <div className='flex flex-col gap-3'>
            {
                topRated.map((val,idx)=>{
                    if(idx<=4){
                    return <div key={val.id} className='flex justify-between items-center gap-2 sm:gap-3 border border-[#443831] p-2 rounded-xl hover:border-[#91A9BC]'>
                        <div onClick={()=>navigate(`/main/product/detail/${val.id}`)} className='flex items-center gap-3 sm:gap-6 cursor-pointer min-w-0 '>
                            <img className='h-14 w-14 sm:h-16 sm:w-16 shrink-0 object-contain object-left bg-[#F0EFEB] rounded-lg' src={val.image}/>
                            <p className='font-semibold text-sm sm:text-base'>₹{val.price}</p>
                        </div>
                        <div onClick={()=>addItems(val)} className='border border-[#443831] rounded-xl px-2 py-2 hover:bg-[#91A9BC] hover:text-[#1B1715] shrink-0'><ShoppingBag size={17}/></div>
                    </div>
                 } })
            }
         </div>
      </div>

      <div className='bg-[#251E1A] text-[#F0EAE3] w-full lg:w-[50%] flex flex-col gap-5 rounded-xl border border-[#443831] p-3 sm:p-5'>
        <div className='flex justify-between items-center gap-2'>
           <p className='font-bold text-lg sm:text-xl flex items-center gap-2'><Zap className='text-[#91A9BC]'/>New Arrivals</p>
           <p onClick={()=>{
              setFeatured("Newest First")
              navigate("/main/products",{state:{featured:"Newest First"}})
           }} className='flex items-center text-sm gap-1 cursor-pointer text-[#91A9BC]'>View All<ArrowRight size={15}/></p>
       </div>
        <div className='flex flex-col gap-3'>
            {
                newArrivals.map((val,idx)=>{
                    if(idx<=4){
                    return <div key={val.id} className='flex justify-between items-center gap-2 sm:gap-3 border border-[#443831] p-2 rounded-xl hover:border-[#91A9BC]'>
                        <div onClick={()=>navigate(`/main/product/detail/${val.id}`)} className='flex items-center gap-3 sm:gap-6 cursor-pointer min-w-0'>
                            <img className='h-14 w-14 sm:h-16 sm:w-16 shrink-0 object-contain object-left bg-[#F0EFEB] rounded-lg' src={val.image}/>
                            <p className='font-semibold text-sm sm:text-base'>₹{val.price}</p>
                        </div>
                        <div onClick={()=>addItems(val)} className='border border-[#443831] rounded-xl px-2 py-2 hover:bg-[#91A9BC] hover:text-[#1B1715] shrink-0'><ShoppingBag size={17}/></div>
                    </div>
                 } })
            }
         </div>
      </div>
    </div>
  )
}

export default TopProducts
