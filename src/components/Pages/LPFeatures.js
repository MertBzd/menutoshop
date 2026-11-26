/* eslint-disable react/no-unescaped-entities */
import React from 'react';
import {
  IconUserHeartFilled, IconPaletteFilled, IconUsersFilled, IconTagPercentFilled, IconProductStoreBuilderFilled, IconImageSliderFilled
} from '@jotforminc/svg-icons';

const LPFeatures = () => {
  return (
    <div className="hidden lg:flex flex-col flex py-12 justify-center">
      <div className="flex flex-col px-28 py-10">
        <p class="color-navy-700 font-circular line-height-4xl font-bold text-7xl lg:line-height-8xl text-center">
          <span className="lp-menu-creation-title">Powerful Features</span>
          {' '}
          of Jotform Menu Creation
        </p>
        <p className="color-navy-700 font-circular font-medium text-lg line-height-xl text-center mt-4">Create, Customize and Share Your Menu with Ease</p>
      </div>
      <div className="flex flex-col gap-5 justify-center items-center">
        <div className="flex flex-row gap-6">
          <div className="w-104 h-52 radius-2xl shadow-lg pl-4 py-6">
            <IconPaletteFilled className="radius bg-blue-100 w-10 h-10 color-blue-400 p-2" />
            <p className="color-navy-700 font-circular line-height-xl font-bold text-lg mt-6 mb-2">Create Customizable Store</p>
            <p className="color-navy-300 font-circular text-md font-normal w-96 line-height-xl pb-4">
              Personalize your Store with unique designs, including colors, patterns, and embedded logos, to align with your brand identity.
            </p>
          </div>
          <div className="w-104 h-52 radius-2xl shadow-lg pl-4 py-6">
            <IconUserHeartFilled className="radius bg-blue-100 w-10 h-10 color-blue-400 p-2" />
            <p className="color-navy-700 font-circular line-height-xl font-bold text-lg mt-6 mb-2">No Coding Required</p>
            <p className="color-navy-300 font-circular text-md font-normal w-96 line-height-xl pb-4">
              Effortlessly create and manage your store with Jotform's user-friendly, intuitive interface designed for everyone.
            </p>
          </div>
          <div className="w-104 h-52 radius-2xl shadow-lg pl-4 py-6">
            <IconUsersFilled className="radius bg-blue-100 w-10 h-10 color-blue-400 p-2" />
            <p className="color-navy-700 font-circular line-height-xl font-bold text-lg mt-6 mb-2">Embed Website Links</p>
            <p className="color-navy-300 font-circular text-md font-normal w-96 line-height-xl pb-4">
              Use your store to drive traffic to your website and increase your online presence and engagement.
            </p>
          </div>
        </div>

        <div className="flex flex-row gap-6">
          <div className="w-104 h-52 radius-2xl shadow-lg pl-4 py-6">
            <IconImageSliderFilled className="radius bg-blue-100 w-10 h-10 color-blue-400 p-2" />
            <p className="color-navy-700 font-circular line-height-xl font-bold text-lg mt-6 mb-2">Enhanced User Engagement</p>
            <p className="color-navy-300 font-circular text-md font-normal w-96 line-height-xl pb-4">
              Direct customers to interactive content like your products, store, or promotional offers to increase user engagement
            </p>
          </div>
          <div className="w-104 h-52 radius-2xl shadow-lg pl-4 py-6">
            <IconProductStoreBuilderFilled className="radius bg-blue-100 w-10 h-10 color-blue-400 p-2" />
            <p className="color-navy-700 font-circular line-height-xl font-bold text-lg mt-6 mb-2">Share Your Products with Store Builder</p>
            <p className="color-navy-300 font-circular text-md font-normal w-96 line-height-xl pb-4">Share your Store to increase demand for your products</p>
          </div>
          <div className="w-104 h-52 radius-2xl shadow-lg pl-4 py-6">
            <IconTagPercentFilled className="radius bg-blue-100 w-10 h-10 color-blue-400 p-2" />
            <p className="color-navy-700 font-circular line-height-xl font-bold text-lg mt-6 mb-2">Update your prices and discount</p>
            <p className="color-navy-300 font-circular text-md font-normal w-96 line-height-xl pb-4">
              Quickly update prices and apply discounts to offer competitive prices for your products and provide special discounts to your customers.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
};
export default LPFeatures;
