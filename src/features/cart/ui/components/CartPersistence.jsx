import React , { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { store } from '../../../../app/store/store'
import { setCartItems } from '../../state/cartSlice'

export const CartPersistence = () => {
   let dispatch= useDispatch()
   let {cartItems,isHydrated}= useSelector((store)=>store.cart)
   const hydrateCart=useCallback(()=>{
      dispatch(setCartItems(JSON.parse(localStorage.getItem("cart")) || []))
    },[dispatch])
   
       useEffect(( )=>{hydrateCart()},[hydrateCart])


   useEffect(() => {
    if (isHydrated) {
      localStorage.setItem("cart", JSON.stringify(cartItems));
    }
  }, [cartItems, isHydrated]);
  return null
}


