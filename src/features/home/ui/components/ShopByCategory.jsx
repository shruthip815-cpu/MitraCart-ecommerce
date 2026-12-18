
import React from 'react'
import {Shirt,Cap,Laptop,Sofa,CookingPot,Watch,ArrowRight} from 'lucide-react'

const ShopByCategory = ({productsCategory,newData,setCategory,category,navigate}) => {
  const categoryIcons = {
    Clothing: Shirt,
    Electronics: Laptop,
    Accessories: Watch,
    Sports: Cap,
    Kitchen: CookingPot,
    Furniture: Sofa
  }
  return (
    <div className='p-3 sm:p-5'>
      <div className='flex justify-between items-center gap-3'>
        <h1 className='font-semibold text-lg sm:text-xl text-[#F0EAE3]'>ShopByCategory</h1>
        <p onClick={()=>navigate("/main/products")} className='flex gap-1 items-center cursor-pointer text-[#91A9BC] hover:text-[#A7BAC9]'>View All<ArrowRight/></p>
      </div>
      <br/>
      <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3'>
        {
        productsCategory.map((val) => {
          const products=newData.filter((product)=>val===product.category)
          const Icon = categoryIcons[val]
 
          return (
            <div onClick={()=>{
              setCategory(val)
              navigate("/main/products",{state:{category:val}})
              }} key={val} className='border border-[#443831] bg-[#302722] text-[#F0EAE3] rounded-xl flex flex-col w-full px-3 sm:px-5 py-6 sm:py-8 gap-2 items-center cursor-pointer transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:bg-[#382E28]'>
              {Icon && <Icon size={35} color='#91A9BC'/>}
              <div className='flex flex-col items-center text-center'>
                 <p className='font-semibold'>{val}</p>
                 <p className='text-sm text-[#C5B9AF]'>{products.length} Items</p>
              </div>
            </div> 
          )
        })
      }
      </div>
    </div>
  )
}

export default ShopByCategory
