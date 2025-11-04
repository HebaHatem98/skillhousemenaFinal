import React, { useState } from 'react'
import { Button, Input, Textarea } from '@heroui/react'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { formScheme } from '../scheme'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'

export default function ContactForm() {

    const animationVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
    };

    const [isLoading, setIsLoading] = useState(false)
    const [errMsg, setErrMsg] = useState("")
    const [successMsg, setSuccessMsg] = useState("")

    const { handleSubmit, register, formState: { errors }, reset } = useForm({
        defaultValues: {
            name: "",
            email: "",
            organization: "",
            message: "",
        },
        resolver: zodResolver(formScheme),
        mode: "onBlur"
    })

    async function handleFormSubmission (data) { 
    setErrMsg("") 
    setSuccessMsg("") 
    setIsLoading(true) 

    try {
        const SERVICE_ID = 'outlookServiceIdEmailJs';
        const TEMPLATE_ID = 'template_hcx3aff';
        const PUBLIC_KEY = 'mGWxfKVLVu3PIlwOz'; 

        const result = await emailjs.send(SERVICE_ID, TEMPLATE_ID, data, PUBLIC_KEY);
        
        console.log(result.text); 
        setSuccessMsg("Message sent successfully! We'll be in touch soon.");
        
        reset();

    } catch (error) {
        console.error(error); 
        setErrMsg("Failed to send message. Please try again or contact us directly.");
    } finally {
        setIsLoading(false);
    }
}

  return (
    <section className='container-props mb-25'>
        {/* Wrapper  */}
        <motion.div variants={animationVariants}
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true, amount: 0.3}}
                           className='grid grid-cols-1 lg:grid-cols-2 gap-5 items-center'>
            {/* Image */}
            <div
                           className='hidden lg:block contact-footer-bg hover:scale-101 transition duration-300 rounded-3xl h-[650px] bg-center bg-cover overflow-hidden'></div>
            {/* Form  */}
            <form
                           onSubmit={handleSubmit(handleFormSubmission)} className='px-2 lg:p-10 flex flex-col gap-y-5'>
                <h2 className='text-heading font-bold text-4xl leading-12 mb-5'>Send Us a Message</h2>
                <Input  classNames={{inputWrapper: ["focus-within:border-brand-secondary","focus-within:hover:border-brand-secondary","focus-within:border-2","border-1","border-[#A7A7AA]"]}} isInvalid={Boolean(errors.name?.message)} errorMessage={errors.name?.message} variant="bordered" label="Full Name" type="text" {...register("name")} />
                <Input classNames={{inputWrapper: ["focus-within:border-brand-secondary","focus-within:hover:border-brand-secondary","focus-within:border-2","border-1","border-[#A7A7AA]"]}} isInvalid={Boolean(errors.email?.message)} errorMessage={errors.email?.message} variant="bordered" label="Email" type="email" {...register("email")} />
                <Input classNames={{inputWrapper: ["focus-within:border-brand-secondary","focus-within:hover:border-brand-secondary","focus-within:border-2","border-1","border-[#A7A7AA]"]}} isInvalid={Boolean(errors.organization?.message)} errorMessage={errors.organization?.message} variant="bordered" label="Organization" type="text" {...register("organization")} />
                <Textarea classNames={{inputWrapper: ["focus-within:border-brand-secondary","focus-within:hover:border-brand-secondary","focus-within:border-2","border-1","border-[#A7A7AA]"], input: "min-h-[120px] max-h-[120px] resize-none"}} className="mb-5" isInvalid={Boolean(errors.message?.message)} errorMessage={errors.message?.message} variant='bordered' label="Message" type="text" {...register("message")}/>
                <Button className='h-13 font-semibold text-base leading-5 bg-brand-secondary text-card-bg hover:bg-brand-primary transition-all duration-300' isLoading={isLoading} type="submit">
                    Submit
                </Button>
                {errMsg && <p className="p-2 bg-red-200 text-red-700 text-sm text-center capitalize rounded">{errMsg}</p>}
                {successMsg && <p className="p-2 bg-green-200 text-green-700 text-sm text-center capitalize rounded">{successMsg}</p>}
            </form>
        </motion.div>
    </section>
  )
}
