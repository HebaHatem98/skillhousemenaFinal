import React, { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import NavLogo from "../assets/NavLogo.svg"
import { scrollToTopBtn } from '../helpers';


export default function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navbarRef = useRef(null);
  useEffect (() => {
    const handleClickOutside = (event) => {
      if (navbarRef.current && !navbarRef.current.contains(event.target) && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMenuOpen]);

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

  return (
    <header>
       <nav ref={navbarRef} className='w-full h-23 border-b border-gray-100 flex items-center justify-center fixed z-999 bg-white'>
      <div className='container-props bg-white flex lg:grid lg:grid-cols-5 xl:grid-cols-4 justify-between items-center'>
        {/* NavLogo */}
        <div className='col-span-1'>
          <Link to="/" onClick={scrollToTopBtn}>
            <img src={NavLogo} alt="Skill House Logo Image" />
          </Link>
        </div>
        {/* Wrapper*/}
        <div className='hidden lg:flex lg:justify-between items-center lg:col-span-4 xl:col-span-3'>
           {/* NavLinks */}
        <div className='flex gap-2 py-1 px-2'>
          <NavLink to="/" onClick={scrollToTopBtn} className="rounded-xl py-3 px-4 font-semibold text-brand-primary hover:bg-card-bg text-base transition-background">Home</NavLink>
          <NavLink to="/about" onClick={scrollToTopBtn} className="rounded-xl py-3 px-4 font-semibold text-brand-primary hover:bg-card-bg text-base transition-background flex flex-nowrap gap-1"><span>About</span> <span>Us</span></NavLink>
          <NavLink to="/youth-programs" onClick={scrollToTopBtn} className="rounded-xl py-3 px-4 font-semibold text-brand-primary hover:bg-card-bg text-base transition-background flex flex-nowrap gap-1"><span>Youth</span> <span>Programs</span></NavLink>
          <NavLink to="/corporate-solutions" onClick={scrollToTopBtn} className="rounded-xl py-3 px-4 font-semibold text-brand-primary hover:bg-card-bg text-base transition-background flex flex-nowrap gap-1"><span>Corporate</span> <span>Solutions</span></NavLink>
        </div>
        {/* Contact Us Button */}
        <div>
          <Link to="/contact-us" onClick={scrollToTopBtn}>
            <button className='font-semibold text-base text-card-bg py-4 px-6 rounded-xl bg-brand-secondary cursor-pointer hover:bg-brand-primary transition-background flex flex-nowrap gap-1'><span>Contact</span> <span>Us</span></button>
          </Link>
        </div>
        </div>
        {/* Menu Button*/}
                <div className="flex lg:hidden">
                    <button
                        onClick={toggleMenu}
                        type="button"
                        className="cursor-pointer flex items-center justify-center py-2 rounded-md text-brand-secondary hover:text-brand-primary hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-primary"
                        aria-expanded={isMenuOpen}
                        id="menu-button"
                        aria-controls="menu-list"
                        aria-label="Toggle navigation menu"
                    >
                      
                           {isMenuOpen ? <i 
                            className="h-6 w-6 fa-times fa-2xl fas translate-y-1/2" 
                            aria-hidden="true" 
                        ></i> : <i 
                            className="h-6 w-6 fa-bars fa-2xl fas translate-y-1/2" 
                            aria-hidden="true" 
                        ></i>}                    </button>
                </div>
       
      </div>
{/* Collapsible Menu*/}
<div
    className={`
        lg:hidden 
        w-full sm:w-[40%] md:w-[33%] sm:right-[5%] 
        sm:mt-5 sm:rounded-xl absolute top-23 bg-white 
        shadow-lg z-10 
        
        /* TRANSITION AND STATE CLASSES */
        transition-all duration-300 ease-in-out transform 
        origin-top 
        ${isMenuOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'}
    `}
    id="menu-list"
>
    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 ">
        {/* NavLinks */}
        <NavLink to="/" onClick={() => {toggleMenu(),scrollToTopBtn()}} className="text-brand-primary hover:bg-card-bg  block px-3 py-2 rounded-md text-base font-medium">Home</NavLink>
        <NavLink to="/about" onClick={() => {toggleMenu(),scrollToTopBtn()}} className="text-brand-primary hover:bg-card-bg  block px-3 py-2 rounded-md text-base font-medium">About Us</NavLink>
        <NavLink to="/youth-programs" onClick={() => {toggleMenu(),scrollToTopBtn()}} className="text-brand-primary hover:bg-card-bg  block px-3 py-2 rounded-md text-base font-medium">Youth Programs</NavLink>
        <NavLink to="/corporate-solutions" onClick={() => {toggleMenu(),scrollToTopBtn()}} className="text-brand-primary hover:bg-card-bg  block px-3 py-2 rounded-md text-base font-medium">Corporate Solutions</NavLink>

        {/* Contact Us Button */}
        <div className="pt-4 border-t border-gray-100">
            <Link to="/contact-us" onClick={() => {toggleMenu(),scrollToTopBtn()}}>
                <button className='w-full text-center font-semibold text-base text-card-bg py-3 px-6 rounded-xl bg-brand-secondary cursor-pointer hover:bg-brand-primary transition-background'>
                    Contact Us
                </button>
            </Link>
        </div>
    </div>
</div>
    </nav>
    </header>
  )
}

