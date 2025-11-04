import React from 'react'
import { Link } from 'react-router-dom'
import YouthIcon1 from '../assets/YouthOutcomesIcon1.svg'
import YouthIcon2 from '../assets/YouthOutcomesIcon2.svg'
import YouthIcon3 from '../assets/YouthOutcomesIcon3.svg'
import YouthIcon4 from '../assets/YouthOutcomesIcon4.svg'
import YouthIcon5 from '../assets/YouthOutcomesIcon5.svg'
import { motion } from 'framer-motion'



export default function OutcomesForLearners() {

    const animationVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

  return (
    <section className='bg-card-bg max-w-[1440px] mx-auto'>
        {/* Wrapper  */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-y-10 gap-x-5 container-props py-25 items-center'>
            {/* Left Card  */}
            <motion.div    variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.1}}
                           className='grid grid-cols-2 gap-10 col-span-1'>
                <h2 className='col-span-2 text-heading font-bold text-4xl leading-12 flex flex-col'><span>Outcomes</span><span>for learners</span></h2>
                <Link to="/contact-us"><button className='cursor-pointer text-card-bg text-base bg-brand-secondary font-semibold hover:bg-brand-primary transition-colors rounded-xl py-4 px-6 flex flex-row flex-nowrap gap-1 justify-center'><span>Enroll</span><span>in</span><span>Youth</span><span>Programs</span></button></Link>
            </motion.div>
            {/* Right Side Grid  */}
            <motion.div variants={animationVariants}
                                                        initial="hidden"
                                                        whileInView="visible"
                                                        viewport={{ once: true, amount: 0.3}}
                                                        className='lg:col-span-2 flex flex-col gap-5'>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                    <div
                           className='hover:scale-101 transition duration-300 [box-shadow:0_8px_24px_0_#dde1ee66] bg-white rounded-3xl py-5 px-10 flex gap-x-6 items-center'>
                        <motion.img variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} src={YouthIcon1} alt="" aria-hidden="true" />
                        <motion.p variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} className='font-semibold text-heading leading-6 text-xl'>Increased confidence</motion.p>
                    </div>
                    <div
                           className='hover:scale-101 transition duration-300 [box-shadow:0_8px_24px_0_#dde1ee66] bg-white rounded-3xl py-5 px-10 flex gap-x-6 items-center'>
                        <motion.img variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} src={YouthIcon2} alt="" aria-hidden="true" />
                        <motion.p variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} className='font-semibold text-heading leading-6 text-xl'>Improved collaboration</motion.p>
                    </div>
                </div>
                <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
                    <div
                           className='hover:scale-101 transition duration-300 [box-shadow:0_8px_24px_0_#dde1ee66] bg-white rounded-3xl py-5 px-10 flex gap-x-6 items-center'>
                        <motion.img variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} src={YouthIcon3} alt="" aria-hidden="true" />
                        <motion.p variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.2}} className='font-semibold text-heading leading-6 text-xl'>A future-ready mindset</motion.p>
                    </div>
                    <div
                           className='hover:scale-101 transition duration-300 [box-shadow:0_8px_24px_0_#dde1ee66] bg-white rounded-3xl py-5 px-10 flex gap-x-6 items-center'>
                        <motion.img variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} src={YouthIcon4} alt="" aria-hidden="true" />
                        <motion.p variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.2}} className='font-semibold text-heading leading-6 text-xl'>Stronger employability</motion.p>
                    </div>
                </div>
                <div
                           className='hover:scale-101 transition duration-300 [box-shadow:0_8px_24px_0_#dde1ee66] bg-white rounded-3xl py-5 px-10 flex gap-x-6 items-center'>
                    <motion.img variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} src={YouthIcon5} alt="" aria-hidden="true" />
                    <motion.p variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} className='font-semibold text-heading leading-6 text-xl'>Visible growth for parents and schools</motion.p>
                </div>
            </motion.div>
        </div>
    </section>
  )
}