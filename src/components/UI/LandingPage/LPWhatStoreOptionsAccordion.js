/* eslint-disable react/no-array-index-key */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { IconChevronRight } from '@jotforminc/svg-icons';

const Accordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = index => {
    setOpenIndex(openIndex === index ? null : index);
  };
  const accordionItems = [
    {
      title: 'to Link',
      description: 'Create a store that can be shared with users via link.',
      link: 'Try Link to Menu'
    },
    {
      title: 'with Website',
      description: 'Quickly create a store for any link or web page.',
      link: 'Try Menu with website'
    },
    {
      title: 'for Store Builder',
      description: 'Simply   create your store in the style you want.',
      link: 'Try Menu with website'
    }
  ];

  return (
    <div>
      {accordionItems.map((item, index) => (
        <div
          key={index}
          className={`w-full mx-1 radius-2xl shadow-lg pl-4 py-6 lg:w-104 ${
            openIndex === index ? 'mb-1' : ''
          }`}
        >
          <div
            className="flex flex-row items-center w-full justify-between cursor-pointer"
            onClick={() => toggleAccordion(index)}
          >
            <p className="color-navy-700 font-circular w-full line-height-4xl font-bold text-2xl mt-6">
              Menu
              <span className="lp-menu-creation-title">
                {' '}
                {item.title}
              </span>
            </p>
            <IconChevronRight
              className={`w-8 h-8 color-blue-400 mt-6 mb-2 mr-2 transform transition-transform duration-300 ${
                openIndex === index ? 'hidden' : ''
              }`}
            />
          </div>
          {openIndex === index && item.description && (
            <div className="mt-4">
              <p className="color-navy-700 font-circular w-full text-md font-normal line-height-xl tracking-md">
                {item.description}
              </p>
              {item.link && (
                <div className="flex flex-row items-center mt-6 color-blue-400">
                  <a className="text-md font-normal font-circular line-height-xl">
                    {item.link}
                  </a>
                  <IconChevronRight className="ml w-6 h-6" />
                </div>
              )}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Accordion;
