import React from 'react'
import {useForm} from "react-hook-form"
import {useNavigate} from 'react-router-dom'
import { hydrateUserAction, loginUserAction, logOutUserAction, registerUserAction } from '../state/authAction'
import {useDispatch} from 'react-redux'
export const useAuth = () => {
    let navigate=useNavigate()
    let dispatch=useDispatch()
    let {register,handleSubmit,reset,formState:{errors}}=useForm()
    const loginFormSubmit=(data)=>{
        let {email,password}=data
      dispatch(loginUserAction({email,password}))
      navigate("/main")
    }
    const registerFormSubmit=(data)=>{
      
      let {email,password,name}=data
      dispatch(registerUserAction({email,password,name}))
      navigate("/main")
    }
   
    const logoutUser=async()=>{
     await dispatch(logOutUserAction())
      navigate("/")
    }
  return {register,handleSubmit,reset,formState:{errors},navigate,loginFormSubmit,registerFormSubmit,logoutUser}
}
