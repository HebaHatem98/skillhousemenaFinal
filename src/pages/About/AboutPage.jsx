import React, { lazy, Suspense } from 'react'
import SectionHero from '../../components/SectionHero'
import SectionIntroText from '../../components/SectionIntroText'

const LuxuryOfPractice = lazy(() => import('../../components/LuxuryOfPractice'))
const Founder = lazy(() => import('../../components/Founder'))
const VisionMission = lazy(() => import('../../components/VisionMission'))
const OurValues = lazy(() => import('../../components/OurValues'))

export default function AboutPage() {
  
  const About = {span1: 'About Us', bg: 'aboutBgImg'}
  const AboutText = { h2: 'Our Story', 
                      p:'At earlier times in my life, while studying, I faced so many challenges that I almost gave up. But those struggles planted a dream: to help build an education system that empowers every learner with the luxury of practice — the safe space to try, fail, and grow.',
                      p2:'That dream became Skill House. We believe youth should not be rushed into one path but given the opportunity to explore, create, and build confidence before making life-shaping decisions.',
                      p3:"And just as youth need this space, so do organizations. Companies too must adapt, experiment, and grow to stay relevant in a rapidly changing world. Skill House exists to empower both future generations and today’s leaders to become future-ready, innovative, and resilient."
                    }
  
  return (
    <>
      {/* Hero  */}
      <SectionHero span1={About.span1} bg={About.bg}/>
      
      {/* Our Story Text  */}
      <SectionIntroText h2={AboutText.h2} p={AboutText.p} p2={AboutText.p2} p3={AboutText.p3}/>
      
      <Suspense>
      {/* Luxury Of Practice Quote  */}
      <LuxuryOfPractice/>

      {/* Founder */}
      <Founder/>

      {/* Vision & Mission */}
      <VisionMission />

      {/* Our Values  */}
      <OurValues/>
      </Suspense>
    </>
  )
}

