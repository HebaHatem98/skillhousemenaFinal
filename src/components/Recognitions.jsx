import React from 'react'
import RecogIcon1 from '../assets/RecogIcon1.svg'
import RecogIcon2 from '../assets/RecogIcon2.svg'
import RecogIcon3 from '../assets/RecogIcon3.svg'
import RecogIcon4 from '../assets/RecogIcon4.svg'
import { motion } from 'framer-motion'

export default function Recognitions() {

    const cards = [
        {img: RecogIcon1, text1: 'Top 50 HR Leaders', text2: 'in Saudi Arabia'},
        {img: RecogIcon2, text1: 'Presidential', text2: 'Awards'},
        {img: RecogIcon3, text1: 'CIPD & CMI', text2: 'Tutor'},
        {img: RecogIcon4, text1: 'Keynote Speaker', text2: '& Judge'},
    ]

    const animationVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

  return (
    <section className='mt-25 mb-25 md:mb-36.5 container-props'>

        {/* Header */}

        <motion.div
                           variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}
                           className='mb-15'>
          <h2 className='text-center text-heading font-bold text-4xl mb-5 leading-12'>Recognitions</h2>
          <p className='text-sub-heading text-base font-medium leading-6 text-center'>We are proud to be recognized for our contributions</p>
        </motion.div>

        {/* Grid */}

         <div className='grid grid-cols-1 lg:grid-cols-2  gap-5 items-center'>

          {/* Left Side Grid */}

            <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.2}} className='grid grid-cols-1 md:grid-cols-2 gap-5 h-fit'>
                {cards.map ((card,index) => {
                    return <div key={index} className='duration-300 py-10 pl-10 pr-2 bg-card-bg rounded-3xl hover:scale-101 transition'>
                      <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}>
                            <img src={card.img} className='size-10 mb-5' alt="" aria-hidden="true"/>
                    <p className='text-heading flex flex-col text-xl leading-6 font-semibold'><span>{card.text1}</span><span>{card.text2}</span></p>
                           </motion.div>
                    
                </div>}
                )} 
            </motion.div>

          {/* Right Side Image */}
          <motion.div variants={animationVariants}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: true, amount: 0.3}} >
            <div className='duration-300 hover:scale-101 transition recog h-[510px] lg:w-[93.443%] rounded-3xl relative bg-no-repeat bg-center sm:bg-left lg:bg-center'>
              <div className='hidden lg:block absolute bg-brand-primary w-[81.228%] h-[31.373%] rounded-3xl -right-[7.018%] -bottom-[9.02%]'></div>
            </div>
          </motion.div>

            
         </div>
    </section>
  )
}
