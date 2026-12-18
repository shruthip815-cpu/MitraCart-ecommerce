import React from 'react'
import { useSelector } from 'react-redux'
import {Navigate, Outlet} from 'react-router-dom'
const MainProtected = () => {
  let {user,isloading}= useSelector((state)=>state.auth)
    if(!user){
      return <Navigate to={"/"}/>
    }
    if(isloading) return <h1>loading state...</h1>
  return (
    <div >
      <Outlet/>
    </div>
  )
}

export default MainProtected
