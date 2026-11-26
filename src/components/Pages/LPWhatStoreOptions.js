/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable no-unused-vars */
import React from 'react';
import { IconChevronRight } from '@jotforminc/svg-icons';
import Accordion from '../UI/LandingPage/LPWhatStoreOptionsAccordion';

const LPWhatStoreOptions = () => {
  return (
    <div className='flex flex-col justify-center w-full items-center max-width my-20'>
      <div className="flex flex-col px-2 py-2 md:py-10 md:px-28">
        <p class="color-navy-700 font-circular font-bold text-2xl line-height-4xl text-center lg:text-7xl lg:line-height-8xl">
          What Type of Stores Can Be Created?
        </p>
        <p className="color-navy-700 font-circular font-medium text-lg line-height-xl text-center mt-4">Find the Perfect Store for Your Needs</p>
      </div>
      <div className="hidden gap-3 justify-center items-center py-6 mb-40 lg:flex lg:flex-row lg:gap-6">
        <div className="w-80 h-60 radius-2xl shadow-lg pl-4 py-6 lg:w-104">
          <p className="color-navy-700 font-circular line-height-4xl font-bold text-3xl mt-6 mb-2">
            Menu
            <span className='lp-menu-creation-title'>
              {' '}
              <br />
              to Link
            </span>
          </p>
          <p className="color-navy-700 font-circular text-md font-normal w-full line-height-xl tracking-md pb-0 lg:pb-4 lg:w-96">
            Create a store that can be shared with users via link.
          </p>
          <div className='flex flex-row items-center mt-6 color-blue-400'>
            <a className='text-md font-normal font-circular line-height-xl'>
              Try Link to Menu
            </a>
            <IconChevronRight className='ml w-6 h-6' />
          </div>
        </div>
        <div className="w-80 h-60 radius-2xl shadow-lg pl-4 py-6 lg:w-104">

          <p className="color-navy-700 font-circular line-height-4xl font-bold text-3xl mt-6 mb-2">
            Menu
            <span className='lp-menu-creation-title'>
              {' '}
              <br />
              with Website
            </span>
          </p>
          <p className="color-navy-700 font-circular text-md font-normal w-full line-height-xl tracking-md pb-0 lg:pb-4 lg:w-96">
            Quickly create a store for any link or web page.
          </p>
          <div className='flex flex-row items-center mt-6 color-blue-400'>
            <a className='text-md font-normal font-circular line-height-xl'>
              Try Menu with Website
            </a>
            <IconChevronRight className='ml w-6 h-6' />
          </div>
        </div>
        <div className="w-80 h-60 radius-2xl shadow-lg pl-4 py-6 lg:w-104">
          <p className="color-navy-700 font-circular line-height-4xl font-bold text-3xl mt-6 mb-2">
            Menu
            <span className='lp-menu-creation-title'>
              {' '}
              <br />
              for Store Builder
            </span>
          </p>
          <p className="color-navy-700 font-circular text-md font-normal w-full line-height-xl tracking-md pb-4 lg:w-96">
            Create your store in the style you want.
          </p>
          <div className='flex flex-row items-center mt-6 color-blue-400'>
            <a className='text-md font-normal font-circular line-height-xl'>
              Try Menu with Website
            </a>
            <IconChevronRight className='ml w-6 h-6' />
          </div>
        </div>
      </div>
      <div className='lg:hidden'>
        <Accordion />
      </div>
    </div>
  );
};

export default LPWhatStoreOptions;
