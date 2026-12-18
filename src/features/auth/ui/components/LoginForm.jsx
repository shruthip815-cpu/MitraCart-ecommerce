import React from 'react'
import { ArrowRight,Mail,Lock} from 'lucide-react';


const LoginForm = ({navigate,register,handleSubmit,loginFormSubmit}) => {

  return (
    <div className='bg-[#251E1A] border border-[#443831] p-3 sm:p-4 w-[95%] sm:w-[80%] md:w-[60%] h-auto md:h-[50%] font-syne rounded-2xl'>
      <form onSubmit={handleSubmit(loginFormSubmit)}  className='flex flex-col gap-4 p-2'>
        <div>
          <h1 className='font-semibold text-2xl text-[#F0EAE3]'>Sign In</h1>
          <p className='text-[#C5B9AF]'>Enter your credentials to continue</p>
        </div>
        <div className='flex flex-col gap-4'>
          <div className='relative'>
            <Mail size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-[#91A9BC]'/>
          <input {...register("email")} className='border bg-[#302722] border-[#443831] text-[#F0EAE3] placeholder:text-[#C5B9AF] rounded-2xl pl-10 pr-4 py-3 w-full focus:outline-none focus:border-[#91A9BC]' type='email' placeholder= 'Email address' autoComplete='username'/>
          </div>
          <div className='relative'>
            <Lock size={18} className='absolute left-3 top-1/2 -translate-y-1/2 text-[#91A9BC]'/>
          <input {...register("password")} className='border bg-[#302722] border-[#443831] text-[#F0EAE3] placeholder:text-[#C5B9AF] rounded-2xl pl-10 pr-4 py-3 w-full focus:outline-none focus:border-[#91A9BC]' type='password' placeholder='password' autoComplete='current-password'/>
          </div>
          <button className='bg-[#91A9BC] text-[#1B1715] rounded-xl px-2 py-3 flex justify-center gap-2 cursor-pointer hover:bg-[#A7BAC9]'>Sign in <ArrowRight className='w-5 h-6'></ArrowRight></button>
        </div>
        <div>
          <p className='flex flex-wrap justify-center text-medium text-[#C5B9AF] cursor-pointer'>Don't have an account? <span className='text-[#91A9BC] hover:text-[#A7BAC9]' onClick={()=>navigate("/register")}> Create One</span></p>
        </div>
      </form>
    </div>
  )
}

export default LoginForm