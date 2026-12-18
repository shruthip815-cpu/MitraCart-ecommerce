import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, decrement, increment, removeItemsFromCart ,removeOneItem} from '../state/cartSlice'
import { toast } from 'react-toastify'

export const useCart = () => {
    let dispatch=useDispatch()
    

     const { cartItems } = useSelector((store) => store.cart)

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cartItems))
    }, [cartItems])
    const addItems=(product)=>{
        dispatch(addToCart(product))
       toast.success("Added to cart!")
    }
    const removeAllItems=()=>{
        dispatch(removeItemsFromCart())
    }
    const removeItem=(productId)=>{
        dispatch(removeOneItem(productId))
    }
    const incrementQuantity=(productId)=>{
        dispatch(increment(productId))
    }
    const decrementQuantity=(productId)=>{
        dispatch(decrement(productId))
    }
    const totalBill=()=>{
       return cartItems.reduce(
         (acc, val) => acc + val.price * val.quantity,
             0
           );
    }
    


  return { addItems,removeAllItems,removeItem,incrementQuantity,decrementQuantity,totalBill,cartItems}
}


