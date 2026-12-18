import React from 'react'
import BrandSection from '../components/BrandSection'
import LoginForm from '../components/LoginForm'
import { useAuth} from '../../hooks/authHooks'

const LoginPage = () => {
  let {register,handleSubmit,reset,formState:{errors},navigate,loginFormSubmit}=useAuth()
  return (
    <div className='min-h-screen w-full bg-[#1B1715] text-[#F0EAE3] flex flex-col md:flex-row justify-between'>
      <div className='border-b md:border-b-0 md:border-r border-[#443831] w-full md:w-[50%]'>
        <BrandSection/>
      </div>
      <div className='w-full md:w-[50%] flex flex-col items-center justify-center py-8 sm:py-10 md:py-0 px-3 sm:px-5'>
        <LoginForm navigate={navigate} register={register} handleSubmit={handleSubmit} reset={reset} loginFormSubmit={loginFormSubmit}/>
      </div>
    </div>
  )
}

export default LoginPage


