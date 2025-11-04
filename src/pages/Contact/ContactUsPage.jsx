import React, { lazy, Suspense } from 'react'
import SectionHero from '../../components/SectionHero'
import ContactInfo from '../../components/ContactInfo'
// import ContactForm from '../../components/ContactForm'

const ContactForm = lazy(() => import('../../components/ContactForm'))

export default function ContactUsPage() {

  const Contact = {span1: 'Contact Us', bg: 'contactUsBgImg'}

  return (
    <>
      {/* Hero  */} 
      <SectionHero span1={Contact.span1} bg={Contact.bg}/>
      
      {/* Contact Info  */}
      <ContactInfo/>
      
      <Suspense>
      {/* Form  */}
      <ContactForm/>
      </Suspense>
    </>
  )
}
