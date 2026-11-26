/* eslint-disable @jotforminc/no-native-button */
/* eslint-disable max-len */
/* eslint-disable react/no-array-index-key */
/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable react/prop-types */
import React, { useState } from 'react';
import { IconChevronDown } from '@jotforminc/svg-icons';

const AccordionItem = ({ title, children, level = 'child' }) => {
  const [isOpen, setIsOpen] = useState(false);
  let paddingClass = '';

  if (level === 'parentparent') {
    paddingClass = 'py-0';
  } else if (level === 'parentchild') {
    paddingClass = 'py-2.5';
  } else if (level === 'child') {
    paddingClass = 'pb-2.5';
  }

  const toggleAccordion = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={paddingClass}>
      <a
        className="flex items-center tracking-sm font-normal font-circular color-navy-500 text-md line-height-xl duration-150 ease-in hover:color-yellow-600 cursor-pointer md:text-lg"
        onClick={toggleAccordion}
      >
        {title}
        <IconChevronDown
          className={`ml-1 w-4 h-4 transition-transform duration-200 ${
            isOpen ? 'transform rotate-180' : ''
          }`}
        />
      </a>
      {isOpen && <div className="mt-2 pl-4">{children}</div>}
    </div>
  );
};

const Accordion = ({ items }) => {
  return (
    <div>
      {items.map((item, index) => (
        <AccordionItem key={index} title={item.title} level={item.level}>
          {item.content}
        </AccordionItem>
      ))}
    </div>
  );
};
export default Accordion;
