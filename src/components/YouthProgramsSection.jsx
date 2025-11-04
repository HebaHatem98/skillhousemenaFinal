import React from 'react'
import OrangeArrow from '../assets/OrangeArrow.svg'
import { motion } from 'framer-motion'

export default function YouthProgramsSection() {

    const animationVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const YouthPrograms = [
    {   bg:'youth-programs-card-bg-left',
        age:'Ages 12–18',
        text1:'Life skills, ',
        text2:'confidence,',
        text3:'and self-expression.',
        exText:'Example: a 90-second Passion Talk to showcase communication and presence.',
        
    },
    {   bg:'youth-programs-card-bg-right',
        age:'Ages 18–24',
        text1:'Career readiness, ',
        text2:'leadership,',
        text3:'and capstone projects',
        exText:'Example: developing and pitching a startup or social impact initiative.',
        
    }
    ]
  return (
    <section className='container-props mb-25'>
        {/* Header  */}
        <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}>
            <h2 className='text-center text-heading font-bold text-4xl mb-15 leading-12'>Programs</h2>
        </motion.div>
        {/* Grid  */}
        <motion.div variants={animationVariants}
                                                        initial="hidden"
                                                        whileInView="visible"
                                                        viewport={{ once: true, amount: 0.05}}
                                                        className='grid grid-cols-1 lg:grid-cols-2 gap-5'>
            {YouthPrograms.map((program,index) => <div key={index} className='hover:scale-101 duration-300 bg-brand-primary transition rounded-3xl overflow-hidden'>
                {/* Image  */}
                <div className={`${program.bg} bg-center bg-cover bg-blend-overlay h-50`}></div>
                {/* Text  */}
                <div className='p-10 bg-brand-primary h-auto xl:h-[308px]'>
                    {/* Age group  */}
                    <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} className='bg-brand-secondary py-2 px-3 rounded-3xl w-fit mb-5'>
                        <span className='font-semibold text-white text-base leading-6'>{program.age}</span>
                    </motion.div>
                    {/* Text  */}
                    <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} className='mb-10 text-white flex flex-col'>
                        <div className='flex flex-col sm:flex-row lg:flex lg:flex-col xl:flex-row gap-x-2'>
                            <span className='text-3xl sm:text-[32px] leading-10 font-semibold'>{program.text1} </span>
                            <span className='text-3xl sm:text-[32px] leading-10 font-semibold'>{program.text2}</span>
                        </div>
                        <div>
                            <span className='text-3xl sm:text-[32px] leading-10 font-semibold'>{program.text3}</span>
                        </div>
                    </motion.div>
                    {/* Example Text */}
                    <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} className='flex gap-x-5 items-center'>
                        <img src={OrangeArrow} alt="" aria-hidden="true" />
                        <p className='text-white font-normal text-base leading-6 sm:pr-[23.019%]'>
                            {program.exText}
                        </p>
                    </motion.div>
                </div>
            </div>)}
        </motion.div>
    </section>
  )
}
