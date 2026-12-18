
import React, { useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import { useAllProducts } from '../../hooks/ProductHook'
import Filter from '../components/Filter'
import { useLocation } from 'react-router-dom'
import { useCart } from '../../../cart/hooks/CartHook'

const ProductsPage = () => {
  const location=useLocation()
  let {newData,productsCategory,setSearch,setCategory,category,setFeatured,featured,navigate}=useAllProducts()
   useEffect(() => {
  setCategory(location.state?.category||null)
   }, [location.state?.category])

   useEffect(()=>setFeatured(location.state?.featured||null),[location.state?.featured])
  
  return (
   <div className='min-h-screen bg-[#1B1715] text-[#F0EAE3] p-2 sm:p-4 flex flex-col gap-3'>
    <div className='py-2 px-3 sm:px-6 md:px-12 lg:px-25'>
      <h1 className='font-semibold text-2xl sm:text-3xl md:text-4xl'>All Products</h1>
      {
        category? <p className='text-[#C5B9AF]'> { newData?.length} products found <span className='text-[#91A9BC]'>in {category}</span></p>
      :<p className='text-[#C5B9AF]'> { newData?.length} products found </p>
      }
    </div>
      <div className='py-2 px-3 sm:px-6 md:px-12 lg:px-25'>
        <Filter productsCategory={productsCategory} category={category} featured={featured}
         setCategory={setCategory} setSearch={setSearch} setFeatured={setFeatured} />
      </div>
     <div className='py-2 px-3 sm:px-6 md:px-12 lg:px-25 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3'>
       {
  newData?.map((val) => (
    <ProductCard product={val} key={val.id}  navigate={navigate}/>
  ))
}
    </div>
   </div>
  )
}

export default ProductsPage
