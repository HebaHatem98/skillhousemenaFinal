import React from 'react'
import ImpactIcon1 from '../assets/CorporateImpactIcon1.svg'
import ImpactIcon2 from '../assets/CorporateImpactIcon2.svg'
import ImpactIcon3 from '../assets/CorporateImpactIcon3.svg'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function ImpactForCorporates() {
    
    const impactCards = [
        {text:'Measurable ROI',icon: ImpactIcon1},
        {text:'Stronger performance',icon: ImpactIcon2},
        {text:'Readiness for innovation',icon: ImpactIcon3},
    ]

    const animationVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

  return (
     <section className='bg-card-bg max-w-[1440px] mx-auto'>
        {/* Wrapper  */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-y-10 gap-x-5 container-props py-25 items-center'>
            {/* Left Card  */}
            <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.1}}
                           className='grid grid-cols-2 gap-10 col-span-1'>
                <h2 className='col-span-2 text-heading font-bold text-4xl leading-12 flex flex-col'>Impact</h2>
                <Link to="/contact-us"><button className='cursor-pointer text-card-bg text-base bg-brand-secondary font-semibold hover:bg-brand-primary transition-colors rounded-xl py-4 px-6 flex flex-row flex-nowrap gap-1 justify-center'><span>Corporate</span><span>Solutions</span></button></Link>
            </motion.div>
            {/* Right Side Grid  */}
            <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}
                           className='lg:col-span-2 flex flex-col gap-5'>
                { impactCards.map((card,index) => <div variants={animationVariants} key={index} className='hover:scale-101 transition duration-300 [box-shadow:0_8px_24px_0_#dde1ee66] bg-white rounded-3xl py-5 px-10 flex gap-x-6 items-center'>
                    <motion.img variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} src={card.icon} alt="" aria-hidden="true" />
                    <motion.p variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} className='font-semibold text-heading leading-6 text-xl'>{card.text}</motion.p>
                </div>)}
            </motion.div>
        </div>
    </section>
  )
}
