import React, { lazy, Suspense } from 'react'
import HomeHero from '../../components/HomeHero'
import Slider from '../../components/Slider'

const Recognitions = lazy(() => import('../../components/Recognitions'));
const Paths = lazy(() => import('../../components/Paths'));
const ImpactNumbers = lazy(() => import('../../components/ImpactNumbers'));


export default function HomePage() {
  return (
    <> 
       {/* Hero Section */}
       <HomeHero/>

       {/* Logo Slider Section  */}
       <section className='mt-25'>
          <h2 className='text-center text-heading font-bold text-4xl mb-10 leading-12'>Trusted By</h2>
          <Slider/>
       </section>
      
      <Suspense>
       {/* Recognitions  */}
       <Recognitions/>

       {/* Paths Section  */}
       <Paths/>

       {/* Impact Numbers  */}
       <ImpactNumbers />
       </Suspense>

    </>
  )
}
