import React from 'react'
import { motion } from 'framer-motion'

export default function OurValues() {

    const Values=[
        {h3:'Foundational', span1:'Wisdom', span2:'Virtue', bg:'bg-blue-vector'},
        {h3:'Functional', span1:'Innovation', span2:'Empowerment', bg:'bg-orange-vector'},
        {h3:'Ultimate', span1:'Awareness', span2:'Impact', bg:'bg-green-vector'}
    ]

    const animationVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

  return (
    <section className='container-props my-25'>
        {/* Header  */}
        <motion.h2 variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}
                           className='text-heading font-bold text-4xl leading-12 text-center mb-10'>Our Values</motion.h2>
        {/* Grid  */}
        {/* Three cards  */}
        <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.1}}
                           className='grid grid-cols-1 lg:grid-cols-3 gap-5'>
            {Values.map((value,index) => <div key={index} className='flex flex-col p-15 gap-y-5 text-white bg-brand-primary rounded-3xl relative hover:scale-101 transition duration-300'>
                <div className={`absolute ${value.bg} h-41 w-20 right-0 top-1/2 -translate-y-1/2`}></div>
                <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}>
                    <h3 className='leading-6 font-medium text-xl'>{value.h3}</h3>
                </motion.div>
                <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} className='pl-2'>
                    <ul className='flex flex-col gap-y-2'>
                        <li className='flex flex-row items-center gap-x-3 text-base font-light leading-6'><span className='flex items-center'><i className="fa-solid fa-circle text-[3.25px]"></i></span><span>{value.span1}</span></li>
                        <li className='flex flex-row items-center gap-x-3 text-base font-light leading-6'><span className='flex items-center'><i className="fa-solid fa-circle text-[3.25px]"></i></span><span>{value.span2}</span></li>
                    </ul>
                </motion.div>
            </div>)}
            {/* Footer Card  */}
            <div className='about-footer-bg lg:col-span-3 h-55 rounded-3xl bg-cover bg-center pl-15 pr-5 sm:px-15 py-[40px] sm:py-[50px] hover:scale-101 transition duration-300'>
                <motion.p variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}
                           className='flex flex-col text-start text-2xl sm:text-[32px] leading-10 font-bold text-white'><span>Principles guide us,</span><span>practice drives us,</span><span>and outcomes define us.</span></motion.p>
            </div>
        </motion.div>
    </section>
  )
}
