import React, { lazy, Suspense } from 'react'
import SectionHero from '../../components/SectionHero'
import SectionIntroText from '../../components/SectionIntroText'

const CorporateServices = lazy(() => import('../../components/CorporateServices'))
const ImpactForCorporates = lazy(() => import('../../components/ImpactForCorporates'))

export default function CorporateSolutionsPage() {

  const Corporate = {span1: 'Corporate',span2: 'Solutions', bg: 'corporateBgImg'}
  const corporateText = {h2: 'Strategic HR and L&D Consultancy', p:'We help organizations transform people development into measurable business value.'}
  
  return (
    <>
      {/* Hero  */}
      <SectionHero span1={Corporate.span1} span2={Corporate.span2} bg={Corporate.bg}/>
      
      {/* Text */}
      <SectionIntroText h2={corporateText.h2} p={corporateText.p}/>
      
      <Suspense>
      {/* Services  */}
      <CorporateServices/>
      
      {/* Impact  */}
      <ImpactForCorporates/>
      </Suspense>
    </>
  )
}
