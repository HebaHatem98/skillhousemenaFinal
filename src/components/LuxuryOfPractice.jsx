import React from 'react'
import { motion } from 'framer-motion'

export default function LuxuryOfPractice() {

    const animationVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

  return (
    <section>
        {/* Quote  */}
        <div className='container-props grid grid-cols-1 md:grid-cols-2 gap-10 bg-card-bg rounded-3xl items-center'>
            <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}
                           className='md:col-span-1 p-15 sm:p2 md:p-6 lg:p-10 xl:p-15 flex items-center md:h-[320px]'>
                <p className='text-brand-primary text-[32px] md:text-[24px] lg:text-[28px] xl:text-[32px] leading-10 font-bold'>From future generations to today’s leaders, everyone deserves the luxury of practice — the freedom to try, adapt, and grow.</p>
            </motion.div>
        {/* Image  */}
            <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}
                           className='md:col-span-1'>
                <div className='duration-300 hover:scale-101 transition luxury h-[320px] rounded-3xl bg-center bg-cover bg-no-repeat'></div>
            </motion.div>
        </div>
    </section>
  )
}
