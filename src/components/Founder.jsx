import React from 'react'
import FounderPhoto from '../assets/Founder.webp'
import { motion } from 'framer-motion'

export default function Founder() {

    const founderAchievements = [
        {text: 'Recognized among the Top 50 HR Leaders in Saudi Arabia'},
        {text: 'Presidential Award recipient'},
        {text: 'CIPD & CMI Tutor'},
        {text: 'Founder of Arabian Academy, the first specialized learning institute of its kind in the fragrance industry'},
        {text: 'Keynote Speaker and Judge at leading HR and learning summits across the GCC'},
        {text: 'Recognized among the Top 50 HR Leaders in Saudi Arabia'}
    ]

    const animationVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

  return (
    <section className='container-props mt-25'>
        <div className='flex flex-col-reverse lg:grid lg:grid-cols-2 gap-15 lg:items-center'>
            {/* Founder's Photo  */}
            <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}
                           className='lg:h-[604px] rounded-3xl overflow-hidden'>
                <img src={FounderPhoto} className=' lg:h-full lg:object-cover duration-300 hover:scale-101 transition rounded-3xl' alt="Photo of Mr. Ibrahim ElSharkawy, Skill House MENA's Founder" />
            </motion.div>
            {/* Right Side  */}
            <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.28}}>
                <div>
                    <h2 className='text-heading font-bold leading-12 text-4xl lg:text-3xl xl:text-4xl'>About The Founder</h2>
                </div>
                <div className='duration-300 hover:scale-101 transition bg-card-bg rounded-3xl flex flex-col px-8 py-5 lg:px-5 lg:py-3 my-5 xl:px-8 xl:py-5 lg:mb-4 lg:mt-1.5 xl:my-5'>
                    <span className='font-bold text-2xl lg:text-xl xl:text-2xl leading-9 text-brand-secondary'>Ibrahim Elsharkawy, Assoc. CIPD</span>
                    <span className='font-normal text-2xl lg:text-xl xl:text-2xl leading-9 text-sub-heading'>Founder, Skill House</span>
                </div>
                <div>
                    <p className='font-normal text-base leading-6 text-sub-heading mb-5 lg:mb-4 xl:mb-5'>With more than 15 years of experience in HR, Organizational Development, and Learning & Development, Ibrahim has helped transform people strategies across retail, government, and education in the Middle East.</p>
                </div>
                <div className='flex flex-col gap-4 lg:gap-3 xl:gap-4'>
                    {founderAchievements.map ((achievement,index) => <div key={index} className='flex flex-row gap-3 items-center pr-10'>
                        <div><i className="fa-solid fa-circle-check fa-lg text-brand-secondary translate-y-1/2 "></i></div>
                        <div><p className='font-normal text-base leading-6 text-sub-heading '>{achievement.text}</p></div>
                    </div>)}
                </div>
                
            </motion.div>
        </div>
    </section>
  )
}
