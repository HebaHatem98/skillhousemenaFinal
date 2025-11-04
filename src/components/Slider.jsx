 import React from 'react';

  import CocaColaLogo from '../assets/CocaCola.png';
  import ArabianOudLogo from '../assets/ArabianOud.png'; 
  import OudEliteLogo from '../assets/OudElite.png';


 const logos = [
     { src: CocaColaLogo },
     { src: ArabianOudLogo },
     { src: OudEliteLogo },
   ];

     export default function Slider () {
    const totalSets = 2; 
    const duplicatedLogos = [];
    for (let i = 0; i < totalSets; i++) {
        duplicatedLogos.push(...logos.map((logo, index) => ({ 
            ...logo, 
            key: `${index}-${i}-${Math.random()}` 
        })));
    }
    const customStyles = `
        /* Custom CSS Variables */
        :root {
            --marquee-duration: 12.5s;
            --logo-width: 15rem;
            --logo-count: ${logos.length};
            --gap-size: 335px;
            --total-set-width: calc((var(--logo-width) + var(--gap-size)) * var(--logo-count)); 
        }

        /* Scrolling animation */
        @keyframes scroll {
            to {
                transform: translateX(calc(-1 * var(--total-set-width)));
            }
        }

        /* Apply fade effect on the edges */
        .marquee-mask {
            mask-image: linear-gradient(to right, 
                rgba(0, 0, 0, 0) 0%,   /* Start fully transparent */
                rgb(0, 0, 0) 10%,      /* Fade in quickly */
                rgb(0, 0, 0) 90%,      /* Stay opaque in the middle */
                rgba(0, 0, 0, 0) 100%  /* Fade out at the end */
            );
        }

        .marquee-content {
            /* Width calculation */
            width: calc(var(--total-set-width) * ${totalSets}); 
            animation: scroll var(--marquee-duration) linear infinite;
            gap: var(--gap-size);
        }

        
        .logo-wrapper {
            width: var(--logo-width);
            height: 60px;
            position: relative;
            flex-shrink: 0;
            display: flex;
            align-items: center;
            justify-content: center;
        }
    `;

    const MarqueeItem = ({ logo, isDuplicated }) => (
        <li 
            className="flex items-center"
            aria-hidden={isDuplicated}
        >
            <div className="logo-wrapper">
                <img 
                    decoding="auto" 
                    src={logo.src} 
                    alt="Partner Logo"
                    className="block w-full h-full object-contain"
                />
            </div>
        </li>
    );

    return (
        <div className="w-[90%] mx-auto flex items-center justify-center">
            <style>{customStyles}</style>

            {/* Marquee Container */}
            <div className="w-full max-w-6xl overflow-hidden marquee-mask rounded-xl bg-white shadow-xl">
                
                {/* The scrolling content list */}
                <ul className="flex marquee-content p-0 m-0 list-none" style={{ willChange: 'transform' }}>
                    {duplicatedLogos.map((logo, index) => {
                        const isOriginalSet = index < logos.length; 
                        
                        return (
                            <MarqueeItem 
                                key={logo.key} 
                                logo={logo} 
                                isDuplicated={!isOriginalSet} 
                            />
                        );
                    })}
                </ul>
            </div>
        </div>
    );
};