import React, { useEffect, useState } from 'react';
import { Button } from '@jotforminc/magnet';

const LPReadyTo = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!isVisible) return null;
  return (
    <div className='relative flex flex-col justify-center items-center mt-20 mb-120 w-full max-width'>
      <div className='absolute w-full lp-ready-to-gradient' />
      <div className='absolute -inset-y-1 w-full flex flex-col ready-to-custom-box radius-lg items-center justify-center text-center'>
        <div className='line-height-8xl font-bold text-3xl px-6 w-color-navy-700 font-circular lg:text-7xl w-full'>
          Ready to
          <span className='lp-menu-creation-title'> Create Menu ?</span>
          <p className='color-navy-700 font-circular text-md font-normal line-height-xl tracking-md mt-11'>
            Streamline your store creation process using Jotform and easily create customized stores for any purpose.
          </p>
          <Button className='mt-8 max-w-64 w-full h-12 button-override' onClick={scrollToTop}>
            <p className=''>Create Menu for Free Now</p>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default LPReadyTo;
