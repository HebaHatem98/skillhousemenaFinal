import React from 'react';
import { Link } from 'react-router-dom';


export default function NotFoundPage () {



  return (
    <section className="hero-pt min-h-screen bg-brand-primary flex items-center justify-center px-5 antialiased">
      {/* Wrapper */}
      <div className="section-hero max-w-3xl mx-auto bg-white backdrop-blur-sm shadow-2xl rounded-2xl p-8 md:p-12 w-full text-center transition transform hover:scale-101">

        {/* Icons  */}

        <div className="flex justify-center space-x-4 mb-6">
          <span className='bg-orange-overlay p-4 rounded-full'>
            <i className="fas fa-bolt text-card-bg fa-xl"></i>
          </span>

          <span className='bg-green-overlay p-4 rounded-full'>
            <i className="fas fa-unlink text-card-bg fa-xl"></i>
          </span>
        </div>

        {/* 404 Code */}
        <h1 className="text-7xl md:text-9xl font-extrabold mb-4 text-brand-secondary">404</h1>

        {/* Title */}
        <h2 className="text-2xl md:text-3xl font-bold mb-3 tracking-tight text-brand-primary">Page Not Found</h2>

        {/* Description */}
        <p className="text-base md:text-lg mb-8 text-sub-heading">Oops! It looks like the page you are looking for has been moved or doesn't exist. Let us help you get back on track.</p>

        {/* Home Button */}
        <Link to="/">
            <button className="cursor-pointer bg-brand-secondary flex items-center justify-center w-full sm:w-auto mx-auto px-6 py-4 rounded-xl font-semibold text-lg text-card-bg shadow-lg transition-all duration-300 ease-in-out transform hover:bg-brand-primary">
              Return to Home
            </button>
        </Link>

      </div>
    </section>
  );
};
