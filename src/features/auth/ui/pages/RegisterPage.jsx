import React from 'react'
import { ArrowRight,Mail,Lock,User,Zap} from 'lucide-react';
import {useAuth} from '../../hooks/authHooks';


const RegisterPage = () => {
   let{navigate,handleSubmit,registerFormSubmit,register}= useAuth()
  return (
     <div className='bg-[#1B1715] text-[#F0EAE3] min-h-screen font-syne flex flex-col gap-8 justify-center items-center px-3 sm:px-4 py-8'>
          <div className='flex justify-center gap-2'>
          <div className='bg-[#91A9BC] rounded-xl w-8 p-1 flex items-center justify-center'><Zap className='text-[#1B1715] fill-[#1B1715] w-5 h-4'></Zap></div>
                <p className='text-2xl text-[#F0EAE3]'>Sky<span className='text-[#91A9BC]'>Mart</span></p>
              </div>
        <div className='w-full sm:w-[80%] md:w-[60%] lg:w-[50%] max-w-2xl flex'>
          <form onSubmit={handleSubmit(registerFormSubmit)} className='flex flex-col gap-4 p-4 sm:p-6 bg-[#251E1A] w-full border border-[#443831] rounded-2xl'>
        <div className='flex flex-col gap-1'>
          <h1 className='font-semibold text-[#F0EAE3] text-2xl'>Create account</h1>
          <p className='text-[#C5B9AF]'>Join SkyMart and start shopping</p>
        </div>
        <div className='flex flex-col gap-4'>
          <div className='relative'>
            <User size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-[#91A9BC]'/>
           <input {...register("name")} className='border bg-[#302722] border-[#443831] text-[#F0EAE3] placeholder:text-[#C5B9AF] rounded-2xl pl-10 pr-4 py-3 w-full focus:outline-none focus:border-[#91A9BC]' type='text' placeholder= 'Full name'  autoComplete="name"/>
          </div>
          <div className='relative'>
            <Mail size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-[#91A9BC]'/>
          <input {...register("email")} className='border bg-[#302722] border-[#443831] text-[#F0EAE3] placeholder:text-[#C5B9AF] rounded-2xl pl-10 pr-4 py-3 w-full focus:outline-none focus:border-[#91A9BC]' type='email' placeholder= 'Email address' autoComplete='email'/>
          </div>
          <div className='relative'>
            <Lock size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-[#91A9BC]'/>
          <input {...register("password")} className='border bg-[#302722] border-[#443831] text-[#F0EAE3] placeholder:text-[#C5B9AF] rounded-2xl pl-10 pr-4 py-3 w-full focus:outline-none focus:border-[#91A9BC]' type='password' placeholder='password' autoComplete='new-password' />
          </div>
          <button className='bg-[#91A9BC] text-[#1B1715] rounded-xl px-2 py-3 flex justify-center gap-2 cursor-pointer hover:bg-[#A7BAC9]'>Create Account <ArrowRight className='w-5 h-6'></ArrowRight></button>
        </div>
        <div>
          <p className='flex flex-wrap justify-center text-base text-[#F0EAE3] cursor-pointer'>Already have an account? <span className='text-[#91A9BC] hover:text-[#A7BAC9]' onClick={()=>navigate("/")}>Sign in</span></p>
        </div>
      </form>
        </div>
    </div>
  )
}

export default RegisterPage