import React from 'react'
import FooterLogo from "../assets/FooterLogo.svg"
import { Link } from 'react-router-dom'
import { scrollToTopBtn } from '../helpers';

export default function Footer() {
  return (
    <footer className='bg-brand-primary min-h-93'>
      <div className='container-props grid grid-cols-1 lg:grid-cols-12 py-20 gap-5'>
        {/* Logo  */}
        <div className='col-span-4'>
          <Link to="/" onClick={scrollToTopBtn}>
            <img src={FooterLogo} alt="Skill House Company Logo" />
          </Link>
          <div className='mt-5 pr-2'>
            <p className='text-lg text-footer-text font-normal leading-7'>Skill House is a consultancy and learning platform dedicated to building capability across the full talent lifecycle.</p>
          </div>
        </div>
        {/* Empty col  */}
        <div className='col-span-1'></div>
        {/* Quick Links */}
        <div className='col-span-4 grid grid-cols-2 gap-5'>
          <div className='col-span-1'>
            <p className='text-white text-xl leading-6 font-semibold'>Company</p>
            <ul className='flex flex-col gap-3 mt-5'>
              <li><Link className='text-base text-footer-text font-normal leading-6' to="/" onClick={scrollToTopBtn}>Home</Link></li>
              <li><Link className='text-base text-footer-text font-normal leading-6' to="/about" onClick={scrollToTopBtn}>About Us</Link></li>
              <li><Link className='text-base text-footer-text font-normal leading-6' to="/youth-programs" onClick={scrollToTopBtn}>Youth Programs</Link></li>
              <li><Link className='text-base text-footer-text font-normal leading-6' to="/corporate-solutions" onClick={scrollToTopBtn}> Corporate Solutions</Link></li>
              <li><Link className='text-base text-footer-text font-normal leading-6' to="/contact-us" onClick={scrollToTopBtn}>Contact Us</Link></li>
            </ul>
          </div>
          {/* FAQ & Terms  */}
          {/* <div className='col-span-1'>
            <p className='text-white text-xl leading-6 font-semibold'>Utility</p>
            <ul className='flex flex-col gap-3 mt-5'>
              <li><Link to="/frequently-asked-questions" className='text-base text-footer-text font-normal leading-6'>FAQ</Link></li>
              <li><Link to="/terms" className='text-base text-footer-text font-normal leading-6'>Terms</Link></li>
            </ul>
          </div> */}
        </div>
        
        {/* Social Media Links/Icons */}
        <div className='col-span-3 flex gap-5 lg:justify-end justify-center lg:mt-0 mt-6'>

           <a aria-label='follow-us-on-LinkedIn' href="https://www.linkedin.com/company/skillhousemena" target='_blank' className='size-10 rounded-full bg-white flex justify-center items-center hover:scale-105 transition'><i className="hover:scale-105 transition fa-lg text-brand-primary fa-brands fa-linkedin-in"></i></a>
           {/* <a aria-label='follow-us-on-Instagram' href="" target='_blank' className='size-10 rounded-full bg-white flex justify-center items-center hover:scale-105 transition'><i className="hover:scale-105 transition fa-lg text-brand-primary fa-brands fa-instagram"></i></a> */}
           <a aria-label='follow-us-on-X-Twitter' href="https://x.com/SkillHousemena" target='_blank' className='size-10 rounded-full bg-white flex justify-center items-center hover:scale-105 transition'><i className="hover:scale-105 transition fa-lg text-brand-primary fa-brands fa-x-twitter"></i></a>
           <a aria-label='follow-us-on-Facebook' href="https://www.facebook.com/SkillHouseMENA" target='_blank' className='size-10 rounded-full bg-white flex justify-center items-center hover:scale-105 transition'><i className="hover:scale-105 transition fa-lg text-brand-primary fa-brands fa-facebook-f"></i></a>

        </div>
      </div>
      <div className="text-center pb-5">
          <p className='text-gray-300'>&copy; 2025 Skill House MENA. All Rights Reserved.</p>
        </div>
    </footer>
  )
}
