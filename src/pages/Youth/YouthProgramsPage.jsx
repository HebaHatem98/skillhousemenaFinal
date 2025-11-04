import React, { lazy, Suspense } from 'react'
import SectionHero from '../../components/SectionHero'
import SectionIntroText from '../../components/SectionIntroText'
// import YouthProgramsSection from '../../components/YouthProgramsSection'
// import OutcomesForLearners from '../../components/OutcomesForLearners'

const YouthProgramsSection = lazy(() => import('../../components/YouthProgramsSection'))
const OutcomesForLearners = lazy(() => import('../../components/OutcomesForLearners'))


export default function YouthProgramsPage() {

  const Youth = {span1: 'Youth',span2: 'Programs', bg: 'youthBgImg'}
  const youthText = {h2: 'Empowering Future Generations', p:'Our programs give Generations of Tomorrow (Ajeal Al-Ghad) the chance to practice, explore, and grow before they step into their careers.'}
  // const Head = {h2Span1:'Outcomes',h2Span2:'for learners',btnSpan1:'Enroll',btnSpan2:'in',btnSpan3:'Youth',btnSpan4:'Programs'}
  // const Icons ={YouthIcon1,YouthIcon2,YouthIcon3,YouthIcon4,YouthIcon5}
  // const Text = {p1:'Increased confidence',
  //               p2:'Improved collaboration',
  //               p3:'A future-ready mindset',
  //               p4:'Stronger employability',
  //               p5:'Visible growth for parents and schools'
  //              }
  return (<>
    
    {/* Hero  */}
    <SectionHero span1={Youth.span1} span2={Youth.span2} bg={Youth.bg}/>
        
    {/* Youth Empowering Text */}

    <SectionIntroText h2={youthText.h2} p={youthText.p}/>

    <Suspense>
    {/* Youth Programs Section */}

    <YouthProgramsSection/>

    {/* Outcomes  */}
    <OutcomesForLearners/>
    </Suspense>
    </>
  )
}
