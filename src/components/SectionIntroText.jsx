import React from 'react'
import { motion } from 'framer-motion'

export default function SectionIntroText(props) {

    const animationVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

  return (
    <section className='my-25 container-props'>
        <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}
                            className='flex flex-col gap-y-5'>
          <h2 className='text-heading font-bold text-4xl leading-12'>{props.h2}</h2>
          <p className='text-sub-heading text-base font-medium leading-6'>{props.p}</p>
          {props.p2 && <p className='text-sub-heading text-base font-medium leading-6'>{props.p2}</p>}
          {props.p3 && <p className='text-sub-heading text-base font-medium leading-6'>{props.p3}</p>}
        </motion.div>
    </section>
  )
}
