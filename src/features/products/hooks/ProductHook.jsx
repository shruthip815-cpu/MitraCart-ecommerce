import React, { useEffect, useMemo, useState } from 'react'
import {useQuery} from '@tanstack/react-query'
import { useNavigate, useParams } from "react-router-dom";
import { getAllProducts, getOneProduct } from '../api/ProductApi'

export const useAllProducts = () => {
    let navigate=useNavigate()
    let [search,setSearch]=useState(null)
    let [debounceSearch,setDebounceSearch]=useState(null)
    let [category,setCategory]=useState(null)
    let [featured,setFeatured]=useState(null)
     
   let {data,isPending}=useQuery({
    queryKey:["products",debounceSearch],
    queryFn:()=>getAllProducts(search)
   })

   
   //debounching
   useEffect(()=>{
    let timeout=setTimeout(()=>{
      setDebounceSearch(search)
    },1000)
    return ()=>clearTimeout(timeout)
   },[search])

  //listing categories
   let productsCategory=[...new Set(data?.map((val)=>val.category))]
  
   //filtering by category and sorting by price
   const newData=useMemo(()=>{
    let products=[...(data||[])]
   
   //category filter 
   if(category){
   products= products.filter((val)=>val.category===category)
   }
   //sorying by price
   
     if(featured==="Price:Low->High"){
       products.sort((a,b)=>a.price-b.price)
     }else if(featured==="Price:Hight->Low"){
       products.sort((a,b)=>b.price-a.price)
     }else if(featured==="Top Rated"){
       products.sort((a,b)=>b.rating-a.rating)
     }else if(featured === "Lowest Rated"){
       products.sort((a,b) => a.rating-b.rating)
     }else if(featured === "Newest First"){
       products.sort((a,b) => b.createdAt?.toMillis()-a.createdAt?.toMillis())
     }
     return products
    },[data,category,featured])
   
   

  return {isPending,productsCategory,category,setCategory,search,setSearch,featured,setFeatured,newData,navigate}
}


export const useOneProduct=()=>{
  let navigate=useNavigate()
  let {id}=useParams()
  let {data}=useQuery({
    queryKey:["product",id],
    queryFn:()=>getOneProduct(id)
  })
 
   
   return {data,navigate}
}



// export const useProductByCategory=()=>{
//      let [category,setCategory]=useState(null)
//      let {data,isPending}=useQuery({
//     queryKey:["productsByCategory",category],
//     queryFn:()=>getProductsByCategory(category),
//     enabled: !!category
//    })
//      return {category,setCategory,data}
// }

// export const useSearchProducts=()=>{
//      let [search,setSearch]=useState(null)
//      let {data,isPending}=useQuery({
//     queryKey:["searchedProducts",search],
//     queryFn:()=>getSearchedProducts(search),
//     enabled: !!category
//    })
//      return {search,setSearch,data}
// }



