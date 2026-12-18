import { createSlice } from "@reduxjs/toolkit";

const cartSlice=createSlice({
    name:'cart',
    initialState:{
        cartItems:[],
        isloading:false,
        isHydrated:false
    },
    reducers:{
        addToCart:(state,action)=>{
             const item=state.cartItems.find((val)=>val.id===action.payload.id)
              if(item) {
               item.quantity++;
              }else{
              state.cartItems.push({...action.payload,quantity:1})
              }
        },
        increment:(state,action)=>{
            const item=state.cartItems.find((val)=>val.id===action.payload)
              item.quantity++;
        },
        decrement:(state,action)=>{
              const item=state.cartItems.find((val)=>val.id===action.payload)
              item.quantity--;
        },
        removeItemsFromCart:(state,action)=>{
            state.cartItems=[]
        },
        removeOneItem:(state,action)=>{
            const item=state.cartItems.filter((val)=>val.id!==action.payload)
            state.cartItems=item
             
        },
        setCartItems:(state,action)=>{
            state.cartItems=action.payload,
            state.isHydrated=true
        }
    }
})

export const {addToCart,increment,decrement,removeItemsFromCart,removeOneItem,setCartItems}=cartSlice.actions
export default cartSlice.reducer