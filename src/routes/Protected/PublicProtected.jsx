import React from 'react'
import { useSelector } from 'react-redux'
import {Navigate, Outlet} from 'react-router-dom'

const PublicProtected = () => {
 let {user,isloading}= useSelector((state)=>state.auth)
    if(user){
      return <Navigate to={"/main"}/>
    }
    if(isloading) return(<div className="flex justify-center bg-[#1B1715] items-center min-h-screen">
      <div className="w-10 h-10 border-4 border-[#91A9BC] border-t-transparent rounded-full animate-spin"></div>
    </div>)
  return (
    <div>
      <Outlet/>
    </div>
  )
}

export default PublicProtected
