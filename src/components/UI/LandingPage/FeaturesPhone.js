/* eslint-disable react/button-has-type */
/* eslint-disable @jotforminc/no-native-button */
/* eslint-disable react/no-array-index-key */
import React, { useState } from 'react';
import {
  IconUserHeartFilled, IconPaletteFilled, IconUsersFilled, IconTagPercentFilled, IconProductStoreBuilderFilled, IconImageSliderFilled
} from '@jotforminc/svg-icons';

function FeatureSelector() {
  const [selectedFeature, setSelectedFeature] = useState(0);

  const features = [
    {
      icon: <IconPaletteFilled className="radius bg-blue-100 w-10 h-10 color-blue-400 p-2" />,
      title: 'Create Customizable Store',
      description: 'Personalize your Store with unique designs, including colors, patterns, and embedded logos, to align with your brand identity.'
    },
    {
      icon: <IconUserHeartFilled className="radius bg-blue-100 w-10 h-10 color-blue-400 p-2" />,
      title: 'No Coding Required',
      description: "Effortlessly create and manage your store with Jotform's user-friendly, intuitive interface designed for everyone."
    },
    {
      icon: <IconUsersFilled className="radius bg-blue-100 w-10 h-10 color-blue-400 p-2" />,
      title: 'Embed Website Links',
      description: 'Use your store to drive traffic to your website and increase your online presence and engagement.'
    },
    {
      icon: <IconImageSliderFilled className="radius bg-blue-100 w-10 h-10 color-blue-400 p-2" />,
      title: 'Enhanced User Engagement',
      description: 'Direct customers to interactive content like your products, store, or promotional offers to increase user engagement'
    },
    {
      icon: <IconProductStoreBuilderFilled className="radius bg-blue-100 w-10 h-10 color-blue-400 p-2" />,
      title: 'Share Your Products with Store Builder',
      description: 'Share your Store to increase demand for your products'
    },
    {
      icon: <IconTagPercentFilled className="radius bg-blue-100 w-10 h-10 color-blue-400 p-2" />,
      title: 'Update your prices and discount',
      description: 'Quickly update prices and apply discounts to offer competitive prices for your products and provide special discounts to your customers.'
    }
  ];

  return (
    <div className='flex flex-col gap-4 justify-center items-center mt-6'>
      <div className='flex flex-col gap-4 items-center'>
        <div className='flex flex-row gap-4'>
          {features.slice(0, 3).map((feature, index) => (
            <button
              key={index}
              onClick={() => setSelectedFeature(index)}
            >
              {React.cloneElement(feature.icon, {
                className: `radius w-10 h-10 p-2 ${
                  selectedFeature === index ? 'bg-blue-400 color-blue-100' : 'bg-blue-100 color-blue-400'
                }`
              })}
            </button>
          ))}
        </div>
        <div className='flex flex-row gap-4'>
          {features.slice(3, 6).map((feature, index) => (
            <button
              key={index + 3}
              onClick={() => setSelectedFeature(index + 3)}
            >
              {React.cloneElement(feature.icon, {
                className: `radius w-10 h-10 p-2 ${
                  selectedFeature === index + 3 ? 'bg-blue-400 color-blue-100' : 'bg-blue-100 color-blue-400'
                }`
              })}
            </button>
          ))}
        </div>
        <div className='w-10/12 h-44 max-w-100 flex flex-col radius-2xl px-5 justify-center custom-shadow-box mb-2'>
          <p className="color-navy-700 font-circular line-height-xl font-bold text-lg mb-2">
            {features[selectedFeature].title}
          </p>
          <p className="color-navy-300 font-circular text-md font-normal line-height-xl pb-4">
            {features[selectedFeature].description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default FeatureSelector;
