import React from 'react'

export default function SectionHero({span1,span2,bg}) {


  return ( <>
    {/* Hero  */}
      <section className="hero-pt">
        <div className={`${bg} section-hero h-100 bg-cover container-props rounded-3xl flex items-center justify-center sm:justify-start sm:pl-[105px] `}>
          <h1 className='flex flex-col gap-8 text-center sm:text-start text-[56px]  md:text-[64px] leading-12 font-bold text-white'><span>{span1}</span> {span2 && <span>{span2}</span>}</h1>
        </div>
      </section>
      
      </>
  )
}
