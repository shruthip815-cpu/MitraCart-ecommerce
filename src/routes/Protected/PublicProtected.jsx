import React from 'react'
import { useSelector } from 'react-redux'
import {Navigate, Outlet} from 'react-router-dom'

const PublicProtected = () => {
 let {user,isloading}= useSelector((state)=>state.auth)
    if(user){
      return <Navigate to={"/main"}/>
    }
    if(isloading) return <h1>loading state...</h1>
  return (
    <div>
      <Outlet/>
    </div>
  )
}

export default PublicProtected
