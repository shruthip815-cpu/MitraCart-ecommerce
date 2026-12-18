
import React from 'react'
import BrandDetails from '../components/BrandDetails'
import OurStory from '../components/OurStory'
import OurValues from '../components/OurValues'
import TeamSection from '../components/TeamSection'
import Footer from '../../../../shared/ui/components/Footer'
import { useNavigate } from 'react-router-dom'
import ReadyToShop from '../components/ReadyToShop'

const AboutPage = () => {
  let navigate = useNavigate()

  return (
    <div className="font-syne flex flex-col w-full min-h-screen bg-[#1B1715] text-[#F0EAE3]">

      <div className="w-full px-3 sm:px-6 md:px-10 lg:px-20 xl:px-40 py-4 sm:py-5">
        <BrandDetails />
      </div>

      <div className="w-full px-3 sm:px-6 md:px-10 lg:px-20 xl:px-40 py-4 sm:py-5">
        <OurStory />
      </div>

      <div className="w-full px-3 sm:px-6 md:px-10 lg:px-20 xl:px-40 py-4 sm:py-5">
        <OurValues/>
      </div>

      <div className="w-full px-3 sm:px-6 md:px-10 lg:px-20 xl:px-40 py-4 sm:py-5">
        <TeamSection/>
      </div>

      <div className="w-full flex justify-center px-3 sm:px-6 md:px-10 lg:px-20 xl:px-40 py-4 sm:py-5">
        <ReadyToShop navigate={navigate}/>
      </div>

      <div className='w-full pt-12 sm:pt-16 pb-4'>
        <Footer/>
      </div>

    </div>
  )
}

export default AboutPage
