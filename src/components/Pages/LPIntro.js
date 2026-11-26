/* eslint-disable max-len */
/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable camelcase */
import React from 'react';
import lp_image1 from '../../assets/images/lp_image1.png';
import lp_image2 from '../../assets/images/lp_image2.png';
import lp_image3 from '../../assets/images/lp_image3.png';

const LPIntro = () => {
  return (
    <div className="max-width px-4 xs:px-4 sm:px-4 md:px-6">
      <div className="flex flex-col items-center justify-center">
        <div className="flex flex-col py-6 mt-10 items-center lg:mt-32 mx-auto lg:flex-row">
          <div className="flex flex-col mr-0 lg:pr-16 lg:mr-6">
            <p className="lp-intro-texts font-circular line-height-4xl font-bold text-3xl mb-6 color-navy-700 tracking-xxxs text-left lg:text-6xl lg:line-height-8xl text-left">Creating a store is easier</p>
            <p className="lp-intro-texts font-circular text-md font-normal color-navy-700 line-height-2xl text-left lg:text-xl">
              Now you can set up your own marketplace effortlessly. Simply upload your product images and PDFs,
              and get your store up and running in no time. No technical hassle—just a smooth and efficient way to start selling right away!
            </p>
          </div>
          <img src={lp_image1} class="shrink-0 object-contain h-50 mt-4 lp-Intro-Images lg:h-100" />
        </div>
        <div className="flex flex-col-reverse py-6 lg:flex-row items-center mt-20 mx-auto">
          <img src={lp_image3} class="shrink-0 object-contain h-50 mt-4 lp-Intro-Images lg:h-100" />
          <div className="flex flex-col ml-0 lg:pl-16 lg:mr-6">
            <p className="lp-intro-texts font-circular line-height-4xl font-bold text-3xl mb-6 color-navy-700 tracking-xxxs items-stretch  text-left lg:text-6xl lg:line-height-8xl text-left">Reduce errors and ensure accuracy effortlessly</p>
            <p className="lp-intro-texts font-circular text-md font-normal color-navy-700 line-height-2xl text-left lg:text-xl">
              Eliminate errors from manual data entry and make your store more reliable.
              Our AI-powered system accurately processes data from PDFs and images,
              minimizing mistakes in product details, pricing, and categorization. Save time on manual corrections and ensure a smooth shopping experience for your customers.
            </p>
          </div>
        </div>
        <div className="flex flex-col py-6 lg:flex-row items-center mt-20 mx-auto">
          <div className="flex flex-col mr-0 lg:pr-16 lg:mr-6">
            <p className="lp-intro-texts font-circular font-bold line-height-4xl text-3xl mb-6 color-navy-700 tracking-xxxs text-left lg:text-6xl lg:line-height-8xl text-left">Customize your store now faster</p>
            <p className="lp-intro-texts font-circular text-md font-normal color-navy-700 line-height-2xl text-left lg:text-xl">
              Creating your digital marketplace has never been easier. Simply upload your product images and PDFs, and launch your store instantly. Start selling without wasting time!
            </p>
          </div>
          <img src={lp_image2} class="shrink-0 object-contain h-50 mt-4 lp-Intro-Images lg:h-100" />
        </div>
      </div>
    </div>
  );
};
export default LPIntro;
