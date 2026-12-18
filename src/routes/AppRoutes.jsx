import React, { useEffect } from 'react'
import {RouterProvider,createBrowserRouter} from 'react-router-dom'
import PublicProtected from './Protected/PublicProtected'
import Authlayout from '../app/layouts/Authlayout'
import MainProtected from './Protected/MainProtected'
import Mainlayout from '../app/layouts/Mainlayout'
import { useDispatch } from 'react-redux'
import { hydrateUserAction } from '../features/auth/state/authAction'
import { CartProvider } from '../context/CartContext'



const AppRoutes = () => {
   let dispatch=useDispatch()
  
  useEffect(()=>{
        dispatch(hydrateUserAction())
  },[dispatch])

    let router=createBrowserRouter([
    {
       path:"/",
       element:<PublicProtected/>,
       children:[
        {
            path:"",
            element:<Authlayout/>,
            children:[
                {
                    path:"",
                    lazy:async()=>{
                        const {default:LoginPage}=await import("../features/auth/ui/pages/LoginPage")
                        return {Component:LoginPage}
                    }
                    
                },
                 {
                    path:"register",
                    lazy:async()=>{
                        const {default:RegisterPage}=await import("../features/auth/ui/pages/RegisterPage")
                        return {Component:RegisterPage}
                    }
                    
                }
            ]
        }
       ]
    },
    {
        path:"/main",
        element:<MainProtected/>,
        children:[
            {
                path:"",
                element: <CartProvider>
                            <Mainlayout />
                            </CartProvider>,
                children:[
                    {
                        path:"",
                        lazy:async()=>{
                        const {default:HomePage}=await import("../features/home/ui/pages/HomePage")
                        return {Component:HomePage}
                    }
                        
                    },
                    {
                        path:"products",
                        lazy:async()=>{
                            const {default:ProductsPage}=await import("../features/products/ui/pages/ProductsPage")
                            return {Component:ProductsPage}
                        }
                    },
                    {
                        path:"about",
                        lazy:async()=>{
                        const {default:AboutPage}=await import("../features/about/ui/pages/AboutPage")
                        return {Component:AboutPage}
                    }
                       
                    },
                    {
                        path:"product/detail/:id",
                        lazy:async()=>{
                        const {default:ProductDetail}=await import("../features/products/ui/pages/ProductDetail")
                        return {Component:ProductDetail}
                    }
                        
                    },

          {
            path: "cart",
            lazy: async () => {
                const { default: CartPage } =
                    await import("../features/cart/ui/pages/cartPage")

                return { Component: CartPage }
            }
        }
                ]
            },
        
        ]
    }
    ])
  return <RouterProvider router={router}/>
}

export default AppRoutes
