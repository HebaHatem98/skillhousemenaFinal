import React from 'react'
import RoundedSquare from '../assets/RoundedSquare.svg'
import Arrows from '../assets/Arrows.svg'
import HeroLeft from '../assets/HeroLeft.webp'
import HeroRight from '../assets/HeroRight.webp'
import { Link } from 'react-router-dom'

export default function HomeHero() {
  return (
    <>
    {/* Hero Section  */}
       <section className='h-auto hero-pt'>
        {/* Wrapper  */}
          <div className='section-hero-home container-props grid grid-cols-12 justify-center gap-5 items-center'>
            {/* Left side design  */}
            <div className='hidden lg:col-span-2 lg:flex flex-col gap-5'>
              <div>
                <img src={RoundedSquare} alt="" aria-hidden="true"/>
              </div>
              <div>
                <img src={HeroLeft} alt="" aria-hidden="true" />
              </div>
            </div>
            {/* Middle design  */}
            <div className='col-span-12 lg:col-span-8 px-4 sm:px-10'>
              <div className='pb-10'>
                <div className='text-center pb-5'>
                  <h1 className='font-bold text-5xl sm:text-[64px] lg:text-5xl xl:text-[64px] leading-16 sm:leading-20 flex flex-col'><span className='text-heading'>Building</span><span><span className='text-brand-secondary'>Future-Ready</span> People</span></h1>
                </div>
                <div className='text-center '>
                  <p className='text-sub-heading text-base font-medium leading-6'>From future generations to today’s leaders, Skill House empowers individuals and organizations with the luxury of practice — the freedom to try, adapt, and grow.</p>
                </div>
              </div>
              <div className='text-center w-[90%] gap-4 flex flex-col mx-auto sm:flex sm:flex-row sm:justify-center'>
                
                  <Link to="/youth-programs">
                    <button className='cursor-pointer text-base font-semibold bg-brand-secondary hover:bg-brand-primary transition-colors text-card-bg transition-color leading-5 py-4 px-6 rounded-xl'>Explore Youth Programs</button>
                  </Link>
                
                  <Link to="/corporate-solutions">
                    <button className='cursor-pointer text-base font-semibold hover:bg-brand-primary hover:text-card-bg transition-colors text-brand-primary leading-5 py-3.5 px-[39px] sm:px-6 rounded-xl bg-transparent border-2 border-brand-primary'>Corporate Solutions</button>
                  </Link>
              </div>
            </div>
            {/* Right side design  */}
            <div className='hidden lg:col-span-2 lg:flex flex-col gap-5'>
              <div>
                <img src={HeroRight} alt="" aria-hidden="true" />
              </div>
              <div>
                <img src={Arrows} alt="" aria-hidden="true"/>
              </div>
            </div>
          </div>
       </section>
    </>
  )
}
