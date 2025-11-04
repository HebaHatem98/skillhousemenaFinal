import React from 'react'
import PathsIcon1 from '../assets/PathsIcon1.svg'
import PathsIcon2 from '../assets/PathsIcon2.svg'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function Paths() {

    const animationVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const Paths = [
        {icon: PathsIcon1, h3: 'For Future Generations', p:'Youth and university programs that develop life skills, confidence, creativity, leadership, and employability.' },
        {icon: PathsIcon2, h3: "For Today's Leaders", p:'HR and L&D consultancy services that transform learning into measurable ROI.' }
    ]
    

  return (
    <section className='bg-card-bg max-w-[1440px] mx-auto'>
        {/* Wrapper  */}
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-5 container-props py-25 items-center'>
            {/* Left Card  */}
            <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.18}}
                           className='grid grid-cols-2 gap-5'>
                <h2 className='col-span-2 text-heading font-bold text-4xl leading-12 flex flex-col'><span>Two Pathways,</span><span>One Goal.</span></h2>
                <p className='col-span-2 text-sub-heading text-base font-normal leading-6 mb-5'>Choose the path that aligns with your goals. Whether you are a young individual preparing for the future or a leader enhancing your skills. we have tailored programs to meet your needs.</p>
               <Link to="/contact-us"><button className='cursor-pointer text-card-bg text-base bg-brand-secondary font-semibold hover:bg-brand-primary transition-colors rounded-xl py-4 px-6 flex flex-row flex-nowrap gap-1 justify-center'><span>Choose</span><span>Your</span><span>Path</span></button></Link>
            </motion.div>
            {/* Middle & Right Cards  */}
            {Paths.map ((path,index) => <div key={index} className='duration-300 hover:scale-101 transition py-10 px-6 [box-shadow:0_8px_24px_0_#dde1ee66] bg-white rounded-3xl lg:h-98 xl:h-86  flex flex-col items-center text-center'>
                <motion.img variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}} src={path.icon} alt="" aria-hidden="true" />
                           <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}>
                                <h3 className='text-heading font-semibold text-xl leading-6 my-6'>{path.h3}</h3>
                                <p className='text-sub-heading text-base font-normal leading-6 mb-5'>{path.p}</p>
                           </motion.div>
            </div>)}
        </div>
    </section>
  )
}
