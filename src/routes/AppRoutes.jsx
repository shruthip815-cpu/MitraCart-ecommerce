import React, { useEffect } from 'react'
import {RouterProvider,createBrowserRouter} from 'react-router-dom'
import PublicProtected from './Protected/PublicProtected'
import Authlayout from '../app/layouts/Authlayout'
import LoginPage from '../features/auth/ui/pages/LoginPage'
import RegisterPage from '../features/auth/ui/pages/RegisterPage'
import MainProtected from './Protected/MainProtected'
import Mainlayout from '../app/layouts/Mainlayout'
import ProductsPage from '../features/products/ui/pages/ProductsPage'
import AboutPage from '../features/about/ui/pages/AboutPage'
import { useDispatch } from 'react-redux'
import { hydrateUserAction } from '../features/auth/state/authAction'
import HomePage from '../features/home/ui/pages/HomePage'
import ProductDetail from '../features/products/ui/pages/ProductDetail'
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
                    element:<LoginPage/>
                },
                 {
                    path:"register",
                    element:<RegisterPage/>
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
                        element:<HomePage/>
                    },
                    {
                        path:"products",
                        element:<ProductsPage/>
                    },
                    {
                        path:"about",
                        element:<AboutPage/>
                    },
                    {
                        path:"product/detail/:id",
                        element:<ProductDetail/>
                    }
                ]
            },
        
        ]
    }
    ])
  return <RouterProvider router={router}/>
}

export default AppRoutes
