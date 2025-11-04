import React from 'react'
import { motion } from 'framer-motion'

export default function ImpactNumbers() {
    const animationVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

  return (
    <section className='mb-25'>
      {/* Wrapper  */}
      <div className='container-props '>
        {/* Header  */}
      <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}
                           className='mb-15 mt-25'>
          <h2 className='text-center text-heading font-bold text-4xl mb-5 leading-12'>Our Impact in Numbers</h2>
          <p className='text-sub-heading text-base font-medium leading-6 text-center'>We measure our success by the success of those we empower</p>
      </motion.div>
      {/* Grid  */}
      <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} className='grid grid-cols-1 lg:grid-cols-12 gap-5'>
        {/* Left  */}
        <div className='duration-300 hover:scale-101 transition lg:col-span-4 p-15 bg-brand-primary rounded-3xl'>
          <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.18}} className='flex flex-col gap-5'>
                            <span className='text-brand-secondary font-bold leading-25 text-8xl'>15+</span>
          <p className='font-medium text-4xl text-white leading-12 flex flex-col'><span>Years of</span><span>Experience</span></p>
                           </motion.div>
          
        </div>
        {/* Right grid wrapper  */}
        <div className='lg:col-span-8 grid grid-cols-1 lg:grid-cols-2 gap-5'>
          {/* Top left card  */}
          <div className='duration-300 hover:scale-101 transition lg:col-span-1 rounded-3xl px-15 py-[49px] bg-card-bg'>
            <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} className='flex flex-col justify-center gap-5 lg:text-center'>
              <span className='text-brand-secondary font-bold leading-12 text-5xl'>20,000+</span>
            <p className='font-semibold text-xl leading-6 text-heading'>Learners Impacted</p>
            </motion.div>
            
          </div>
          {/* Top Right Card  */}
          <div className='duration-300 hover:scale-101 transition lg:col-span-1 rounded-3xl px-15 py-[49px] bg-card-bg'>
            <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} className='flex flex-col justify-center gap-5 lg:text-center'>
                            <span className='text-brand-secondary font-bold leading-12 text-5xl'>50+</span>
            <p className='font-semibold text-xl leading-6 text-heading'>Organizations Supported</p>
                           </motion.div>
            
          </div>
          {/* Bottom Image  */}
          <div className='impact-img duration-300 hover:scale-101 transition lg:col-span-2 rounded-r-full rounded-l-full h-[190px] bg-center bg-cover'>
          </div>
        </div>
      </motion.div>
      </div>
    </section>
  )
}
