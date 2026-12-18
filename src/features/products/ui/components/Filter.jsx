
import React from 'react'
import {SearchIcon} from 'lucide-react'

const Filter = ({productsCategory,setCategory,setSearch,setFeatured,category,featured}) => {

  return (
    <div className='border border-[#443831] bg-[#251E1A] p-2 min-h-18 rounded-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3'>
      <div className='bg-[#302722] h-10 rounded-xl px-4 flex flex-1 min-w-0 gap-4 items-center border border-[#443831] focus-within:border-[#91A9BC] '>
        <SearchIcon className='h-4 text-[#91A9BC] shrink-0'/>
        <input onChange={(e)=>setSearch(e.target.value)} className='border border-[#302722] bg-[#302722] text-[#F0EAE3] placeholder:text-[#C5B9AF]/60 outline-none flex-1 min-w-0' type='text' placeholder='Search Products...'/>
      </div>

      <div className='flex flex-col xs:flex-row sm:flex-row gap-2 sm:gap-3 w-full sm:w-auto min-w-0'>
        <select value={category || ""} onChange={(e)=>setCategory(e.target.value)} className='text-[#F0EAE3] bg-[#302722] px-2 h-10 rounded-xl border border-[#443831] flex-1 min-w-0 focus:border-[#91A9BC]'>
          <option value='' >All Categories</option>
          {
            productsCategory?.map((val)=>{
                return <option key={val} value={val}>{val}</option>
            })
          } 
        </select>

        <select value={featured || ''} onChange={(e)=>setFeatured(e.target.value)} className='text-[#F0EAE3] bg-[#302722] px-2 h-10 rounded-xl border border-[#443831] flex-1 min-w-0 focus:border-[#91A9BC]'>
          <option value="">Featured</option>
           <option value="Price:Low->High">Price: Low to High</option>
           <option value="Price:Hight->Low">Price: High to Low</option>
           <option value="Top Rated">Top Rated</option>
           <option value="Lowest Rated">Lowest Rated</option>
            <option value="Newest First">Newest First</option>
        </select>
      </div>
    </div>
  )
}

export default Filter
