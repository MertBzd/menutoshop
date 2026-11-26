/* eslint-disable camelcase */
/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
import React from 'react';
import lp_whatstool1 from '../../assets/images/lp_whatstool1.png';
import lp_whatstool2 from '../../assets/images/lp_whatstool2.png';
import lp_whatstool3 from '../../assets/images/lp_whatstool3.png';
import Accordion from '../UI/LandingPage/FeaturesAccordion';
import AccordionData from '../UI/LandingPage/FeaturesAccordionData';

const LPWhatsTool = () => {
  return (
    <div className="flex flex-col justify-center items-center my-10 w-full">
      <p className="font-circular px-8 font-bold line-height-4xl text-3xl color-navy-700 text-center lg:text-7xl lg:line-height-8xl lg:my-10 lg:px-0">
        Who Benefits from the
        <span className="lp-menu-creation-title"> Menu Creation Tool?</span>
      </p>
      <Accordion data={AccordionData} />
    </div>

  );
};

export default LPWhatsTool;
