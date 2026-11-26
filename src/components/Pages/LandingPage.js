/* eslint-disable no-unused-vars */
/* eslint-disable react/no-unescaped-entities */
/* eslint-disable camelcase */
/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable max-len */
import React from 'react';
import FileSelector from '../Steps/FileSelector';
import lp_howtocreate1 from '../../assets/images/lp_howtocreate1.png';
import lp_howtocreate4 from '../../assets/images/lp_howtocreate4.png';
import lp_howtocreate5 from '../../assets/images/lp_howtocreate5.png';
import LPIntro from './LPIntro';
import LPFeatures from './LPFeatures';
import LPWhatsTool from './LPWhatsTool';
import LPWhatStoreOptions from './LPWhatStoreOptions';
// eslint-disable-next-line import/extensions
import LPReadyTo from './LPReadyTo';
import LpFAQ from './LPFAQ';
import LPHowToCreate from './LPHowToCreate';
import LPFeaturesphone from './LPFeaturesphone';

const LandingPage = () => {
  return (
    <div className='relative'>
      <section className='introduction mx-auto w-full h-full relative px-4 md:px-8 lg:px-12 pt-8'>
        <div className="flex flex-col  mx-auto w-full h-full items-center justify-center gap-4 pb-12">
          <p className='hidden text-xl color-navy-300 font-circular font-medium line-height-2xl lg:block'>Jotform Store Creator with AI</p>
          <div className='text-7xl font-bold color-navy-700 text-center'>
            Easily Turn Your
            <span className='titleGradient'> Menus Into Stores</span>
          </div>
          <div className='text-xl color-navy-700 font-circular line-height-2xl tracking-xxxs text-center'>Upload your menu, open your store! Automatically create an online store.</div>
        </div>
      </section>
      <section className='w-full flex justify-center items-center mb-10 px-5 lg:px-0'>
        <div className='max-width'>
          <FileSelector className='' />
        </div>
      </section>
      <section className='how-it-works w-full px-5 sm:px-6 lg:px-8 lg:px-12 py-16 md:py-24 lg:py-32'>
        <div className="max-width mx-auto w-full relative">
          <h2 className='color-navy-700 line-height-4xl lg:line-height-8xl text-3xl lg:text-7xl font-bold locale text-center '>How do you create your online store?</h2>
          <LPHowToCreate className='lg:hidden' />
          <div className='hidden w-full mt-8 sm:mt-12 flex lg:grid items-start justify-center gap-16 cols-3 mx-auto'>
            <div className='flex flex-col items-center justify-center gap-6 max-w-68 xl:max-w-92'>
              <div class='how-to-create-images xl:72 w-auto'>
                <img
                  src={lp_howtocreate1} class='w-auto how-to-create-images object-contain xl:72'
                />
              </div>
              <div class="how-it-texts-container number-1 relative rtl:pl-0 rtl:pr-10 pl-10 rtl:xl:pl-0 rtl:xl:pr-14 xl:pl-14">
                <h2 class="how-it-texts-container-title font-medium font-circular mb-1 text-left rtl:text-right locale text-xl">Upload the Menu</h2>
                <p class="color-navy-700 line-height-xl font-circular font-normal text-md text-left rtl:text-right locale">Upload your menu, the image or file you want to create. Once installed, our generator instantly creates a unique Market. Our builder guides you through creating a flawless, professional look.</p>
              </div>
            </div>
            <div className='flex flex-col items-center justify-center gap-6 max-w-68 xl:max-w-92'>
              <div className='w-auto how-to-create-images xl:72'>
                <img
                  src={lp_howtocreate4} className='w-auto object-contain how-to-create-images xl:72'
                />
              </div>
              <div class="how-it-texts-container number-2 relative rtl:pl-0 rtl:pr-14 pl-14 rtl:xl:pl-0 rtl:xl:pr-18 xl:pl-18">
                <h2 class="how-it-texts-container-title font-medium mb-1 text-left rtl:text-right locale text-xl">Customizable interface</h2>
                <p class="color-navy-700 line-height-xl font-circular font-normal text-md text-left rtl:text-right locale">Once your market is created, personalize it. Our tool automatically adjusts the size and resolution of your product images to fit your market perfectly without affecting their scannability. Whether it's high-quality PNG or JPG, our system ensures seamless integration.</p>
              </div>
            </div>
            <div className='flex flex-col items-center justify-center gap-6 max-w-68 xl:max-w-92'>
              <div className='w-auto how-to-create-images xl:72'>
                <img
                  src={lp_howtocreate5} className='w-auto object-contain how-to-create-images xl:72'
                />
              </div>
              <div class="how-it-texts-container number-3 relative rtl:pl-0 rtl:pr-14 pl-14 rtl:xl:pl-0 rtl:xl:pr-18 xl:pl-18">
                <h2 class="how-it-texts-container-title font-medium mb-1 text-left rtl:text-right locale text-xl">Share and Use</h2>
                <p class="color-navy-700 line-height-xl font-circular font-normal text-md text-left rtl:text-right locale">Share the image of your grocery store online or integrate it into your website. Prepare your marker to suit your needs. Ready to share? No problem; Our builder designs your marketplace to attract your customers' attention and makes it ready to share.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="flex justify-center w-full px-5 lg:px-12">
        <LPIntro />
      </section>
      <section className='flex justify-center items-center px-5 lg:px-12'>
        <LPFeatures className='hidden lg:flex' />
        <LPFeaturesphone className='lg:hidden' />
      </section>
      <section className='px-5'>
        <LPWhatsTool />
      </section>
      <section className='flex justify-center items-center px-5 lg:mb-20 lg:px-12'>
        <LPWhatStoreOptions />
      </section>
      <section className='mb-56 px-5 lg:px-12'>
        <LpFAQ />
      </section>
      <section className='flex justify-center items-center mt-20 px-5 lg:px-12'>
        <LPReadyTo />
      </section>
    </div>
  );
};

export default LandingPage;
