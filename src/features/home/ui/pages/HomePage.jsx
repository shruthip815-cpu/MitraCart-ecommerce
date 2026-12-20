
import AboutBrand from '../../../../shared/ui/components/AboutBrand'
import DashboardCard from '../components/DashboardCard'
import { useAllProducts } from '../../../products/hooks/ProductHook'
import { useCart } from '../../../cart/hooks/CartHook'
import ShopByCategory from '../components/ShopByCategory'
import TopProducts from '../components/TopProducts'
import BenefitsSection from '../components/BenefitsSection'
import Footer from '../../../../shared/ui/components/Footer'
import { useSelector } from 'react-redux'


const HomePage = () => {
  let {newData,productsCategory,setFeatured,featured,setCategory,category,navigate} = useAllProducts()
  let {cartItems,totalBill,addItems} = useCart()
 let {user}= useSelector((state)=>state.auth)
  return (
    <div className='min-h-screen font-syne flex flex-col items-center w-full bg-[#1B1715] text-[#F0EAE3]'>  
      <div className='w-full px-3 sm:px-6 md:px-10 lg:px-20 xl:px-40 py-4'>
       <AboutBrand navigate={navigate} user={user}/>
      </div>
      <div className='w-full px-3 sm:px-6 md:px-10 lg:px-20 xl:px-40 py-4'>
        <DashboardCard cartItems={cartItems} totalBill={totalBill} productsCategory={productsCategory}/>
      </div>
      <div className='w-full px-3 sm:px-6 md:px-10 lg:px-20 xl:px-40 py-4'>
        <ShopByCategory productsCategory={productsCategory} newData={newData} navigate={navigate} category={category} setCategory={setCategory}/>
      </div>
      <div className='w-full px-3 sm:px-6 md:px-10 lg:px-20 xl:px-40 py-4'>
        <TopProducts newData={newData} addItems={addItems} featured={featured} setFeatured={setFeatured} navigate={navigate}/>
      </div>
      <div className='w-full px-3 sm:px-6 md:px-10 lg:px-20 xl:px-40 py-4'>
        <BenefitsSection/>
      </div>
       <div className='w-full pt-16 pb-4'>
          <Footer/>
         </div>
    </div>
  )
}

export default HomePage
