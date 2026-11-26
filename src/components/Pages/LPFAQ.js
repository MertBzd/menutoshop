import React from 'react';
import Accordion from '../UI/LandingPage/FAQAccordion';

const LpFAQ = () => {
  return (
    <div className='relative flex flex-col justify-center items-center w-full mx-auto md:w-120'>
      <p className='font-circular font-bold text-7xl line-height-8xl text-center color-navy-700 my-10'>FAQ</p>
      <Accordion />
    </div>
  );
};

export default LpFAQ;
