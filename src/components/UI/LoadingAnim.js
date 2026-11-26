/* eslint-disable import/no-extraneous-dependencies */
import React from 'react';
import PropTypes from 'prop-types';
import Lottie from 'react-lottie';

import {
  lightAnimationConf,
  darkAnimationConf
} from '../../constants/aniConstants';

const LoadingAnim = ({ theme = 'light' }) => {
  return (
    <div className='w-full h-full max-height flex items-center justify-center custom-shadow-box lg:py-7 lg:px-7 radius-2xl lg:border lg:border-navy-100'>
      <div className='flex radius-2xl w-full h-full uploadsize-for mx-auto justify-center relative items-center overflow-hidden'>
        <div className='relative h-full py-6 text-md px-12'>
          <div className='flex flex-col items-center justify-center h-full'>
            <Lottie
              options={theme === 'light' ? lightAnimationConf : darkAnimationConf}
              style={{ pointerEvents: 'none' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

LoadingAnim.propTypes = {
  theme: PropTypes.string
};

export default LoadingAnim;
