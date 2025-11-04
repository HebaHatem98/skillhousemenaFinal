import React from 'react'
import Map from '../assets/Map.svg'
import MailIcon from '../assets/MailIcon.svg'
import PhoneIcon from '../assets/PhoneIcon.svg'
import LocationIcon from '../assets/LocationIcon.svg'
import { motion } from 'framer-motion'

export default function ContactInfo() {
    const Info = [
        {icon: MailIcon, h3:'Email Us', span: 'Info@skillhousemena.com'},
        {icon: PhoneIcon, h3:'Call Us', span: 'Egypt: +20 10 1931 1666', span2:'Saudi Arabia: +966 54 841 0049'},
        {icon: LocationIcon, h3:'Visit Our Offices', span: 'Head Office – Cairo, Egypt', span2:'RHQ – Riyadh, Saudi Arabia'},
    ]

    const animationVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

  return (
    <section className='container-props my-25'>
        {/* Header  */}
        <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}
                           className='mb-10'>
            <h2 className='text-heading font-bold text-4xl leading-12'>Let’s Build the Future Together</h2>
        </motion.div>
        {/* Grid  */}
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-5'>
            {/* Info Grid  */}
            <motion.div variants={animationVariants}
                                   initial="hidden"
                                   whileInView="visible"
                                   viewport={{ once: true, amount: 0.1}} className='flex flex-col gap-y-5'>
                {Info.map((info,index) => <div key={index} className='hover:scale-101 transition duration-300 bg-card-bg rounded-3xl px-10 py-[52px] sm:py-0 sm:h-40 flex flex-col sm:flex-row gap-y-10 sm:gap-x-10 sm:items-center'>
                    <motion.img variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.1}} className='size-10' src={info.icon} alt="" aria-hidden="true" />
                    <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}>
                        <h3 className='text-xl leading-6 font-semibold text-heading mb-2'>{info.h3}</h3>
                        <div className='flex flex-col'>
                            <span className='text-xl leading-6 font-normal text-heading'>
                                {info.h3 === "Email Us" ? (<a href="mailto:info@skillhousemena.com">{info.span}</a>) : (info.span)}
                            </span>
                            {info.span2 && <span className='text-xl leading-6 font-normal text-heading'>{info.span2}</span>}
                        </div>
                    </motion.div>
                </div>)}
            </motion.div>
            {/* Map Img  */}
            <motion.div variants={animationVariants}
                                   initial="hidden"
                                   whileInView="visible"
                                   viewport={{ once: true, amount: 0.1}}
                                   className='lg:h-[520]'>
                <img className='lg:h-full lg:object-cover rounded-3xl duration-300 hover:scale-101 transition' src={Map} alt="Illustration map showing Skill House Cairo HQ and Riyadh RHQ" />
            </motion.div>
        </div>
    </section>
  )
}
