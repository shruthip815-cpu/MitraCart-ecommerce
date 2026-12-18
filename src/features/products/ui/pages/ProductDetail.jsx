
import React, { useContext } from 'react'
import { useAllProducts, useOneProduct } from '../../hooks/ProductHook'
import { Shield,Truck,RotateCcw,ArrowLeft,ShoppingCart,Star,Check, ArrowRight} from 'lucide-react'
import { useCart } from '../../../cart/hooks/CartHook'
import { CartContext } from '../../../../context/CartContext'


const ProductDetail = () => {
   let {data,navigate}= useOneProduct()
  let {newData} = useAllProducts()
  let {addItems,cartItems,incrementQuantity,decrementQuantity}= useCart()
  let {setIsCartOpen}=useContext(CartContext)
  const currentIndex = newData.findIndex(val => val.id === data?.id);
  
  
  
  return (
    <div className='min-h-screen w-full px-3 sm:px-6 md:px-10 lg:px-16 xl:px-24 2xl:px-45 py-6 flex flex-col lg:flex-row items-start gap-8 lg:gap-10 bg-[#1B1715] text-[#F0EAE3]'>
       <div className='w-full lg:w-[50%] flex flex-col gap-5'>
        
        <span className='flex flex-wrap gap-2 text-[#91A9BC] font-semibold'> <ArrowLeft onClick={()=>navigate("/main/products")} className='cursor-pointer'/>products/<span className='flex gap-2 text-[#91A9BC] font-semibold'>{data?.category}/</span><span className='flex gap-2 text-[#F0EAE3] font-semibold'>{data?.title}</span></span>
        <div className='w-full aspect-square max-w-[520px] bg-[#F0EFEB] p-2 relative rounded-2xl flex items-center justify-center overflow-hidden '>
            <img className='h-full w-full max-w-full object-contain object-center transition-transform duration-300 ease-in-out hover:scale-110' src={data?.image} alt="" loading='lazy'/>
        </div>
       </div>
       {/* right side of the page */}
       <div className='w-full lg:w-[50%] flex flex-col gap-6 pt-0 lg:pt-12'>
        <div className='border border-[#443831] bg-[#302722] text-[#91A9BC] rounded-3xl px-2 flex justify-center w-30'>{data?.category}</div>
        <div className='flex flex-col gap-5'>
            <p className='text-2xl sm:text-3xl font-bold'>{data?.title}</p>
            <div className='flex flex-wrap items-center gap-3'>
                <p className='flex gap-1'>{
                [1,2,3,4,5].map((val)=>{
                    return <Star key={val} size={20} className={val<=Math.round(data?.rating)?  'fill-[#C9B58C] text-[#C9B58C]'
                          : 'text-[#91A9BC]'}/>
                })
                }  </p>
                <p className='font-semibold'>{data?.rating}</p> 
                <p className='text-[#C5B9AF]'>({data?.ratingCount} reviews)</p>
            </div>
            <hr className='border-[#443831]'/>
            <p className='text-2xl sm:text-3xl font-bold text-[#91A9BC]'>₹{data?.price}</p>
            <hr className='border-[#443831]'/>
            <p className='text-[#C5B9AF] font-semibold'>{data?.description}</p>
            {
                cartItems.some((val)=>val.id===data?.id) ? (
                <div className='flex flex-col gap-2'>

                       <div className='w-full border border-[#91A9BC] text-[#91A9BC] font-semibold rounded-xl py-2 px-3 flex items-center justify-between'>

                         <p className='text-sm'>In cart</p>

                          <div className='flex items-center gap-3'>
                              <button disabled={cartItems.find((val)=>val.id===data.id)?.quantity===1} onClick={()=>decrementQuantity(data?.id)} className='text-[#91A9BC] w-7 h-7 border border-[#443831] rounded-lg cursor-pointer'>
                                     -
                                        </button>
 
                                 <span>
                                  {cartItems.find((val) => val.id === data.id)?.quantity || 0}
                                 </span>

                               <button onClick={()=>incrementQuantity(data?.id)} className='text-[#91A9BC] w-7 h-7 border border-[#443831] rounded-lg cursor-pointer'>
                                  +
                                  </button>
                            </div>

                         </div>                    

   
                    <button onClick={()=>{
                   addItems(data)
                   setIsCartOpen(true)
                   }} className='bg-[#91A9BC] text-[#1B1715] font-semibold rounded-xl py-2 cursor-pointer flex items-center justify-center gap-2 hover:bg-[#A7BAC9]'><Check size={18}/>Added to cart</button>
                 <button onClick={()=>setIsCartOpen(true)} className='border border-[#91A9BC] text-[#91A9BC] font-semibold rounded-xl py-2 cursor-pointer flex items-center justify-center gap-2 hover:bg-[#302722]'>View Cart <ArrowRight size={16}/></button>
                </div>)
                 : 
                 (<button onClick={()=>{
                addItems(data)
                setIsCartOpen(true)
                }} className='bg-[#91A9BC] text-[#1B1715] font-semibold rounded-xl py-2 cursor-pointer flex items-center justify-center gap-2 hover:bg-[#A7BAC9]'><ShoppingCart size={18}/>Add to cart</button>)
            }
            <div className='grid grid-cols-1 sm:grid-cols-3 gap-3'>
                <div className='border border-[#443831] bg-[#302722] text-[#F0EAE3] px-3 py-4 rounded-xl flex flex-col items-center justify-center text-center'>
                    <Truck color='#91A9BC'/>
                    <p className='text-sm font-semibold'>Free Delivery</p>
                    <span className='text-xs font-semibold text-[#C5B9AF]'>On orders 999+</span>
                </div>
                <div className='border border-[#443831] bg-[#302722] text-[#F0EAE3] px-3 py-4 rounded-xl flex flex-col items-center justify-center text-center'>
                    <Shield color='#91A9BC'/>
                    <p className='text-sm font-semibold'>Secure Pay</p>
                    <span className='text-xs font-semibold text-[#C5B9AF]'>256-bit SSL</span>
                </div>
                <div className='border border-[#443831] bg-[#302722] text-[#F0EAE3] px-3 py-4 rounded-xl flex flex-col items-center justify-center text-center'>
                     <RotateCcw color='#91A9BC'/>
                    <p className='text-sm font-semibold'>Easy Returns</p>
                    <span className='text-xs font-semibold text-[#C5B9AF]'>30-day policy</span>
                </div> 

            </div>
            <div className='flex gap-3 w-full'>
              <button disabled={currentIndex === 0} onClick={()=>navigate(`/main/product/detail/${newData[currentIndex-1]?.id}`)} className='border border-[#443831] rounded-xl cursor-pointer px-3 py-2 w-full hover:bg-[#302722] disabled:opacity-40'>Previous</button>
              <button disabled={currentIndex=== newData.length-1} onClick={()=>navigate(`/main/product/detail/${newData[currentIndex+1]?.id}`)} className='border border-[#443831] rounded-xl cursor-pointer px-3 py-2 w-full hover:bg-[#302722] disabled:opacity-40'>Next</button>
           </div>
        </div>

       </div>
    </div>
  )
}

export default ProductDetail
