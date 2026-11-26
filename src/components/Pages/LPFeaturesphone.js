/* eslint-disable react/button-has-type */
/* eslint-disable @jotforminc/no-native-button */
/* eslint-disable max-len */
import React from 'react';
import FeatureSelector from '../UI/LandingPage/FeaturesPhone';

const LPFeaturesphone = () => {
  return (
    <div className='flex flex-col w-full lg:hidden'>
      <p class="color-navy-700 text-3xl font-circular line-height-4xl font-bold lg:line-height-8xl text-center lg:text-7xl mt-10">
        <span className="lp-menu-creation-title">Powerful Features </span>
        of Jotform Menu Creation
      </p>
      <FeatureSelector className='mb-10' />
    </div>
  );
};

export default LPFeaturesphone;
