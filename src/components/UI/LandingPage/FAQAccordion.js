/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable react/prop-types */
/* eslint-disable no-undef */
/* eslint-disable no-unused-vars */
import React, { useState, useMemo } from 'react';
import { IconPlus, IconMinus, IconMagnifyingGlass } from '@jotforminc/svg-icons';
import { Button } from '@jotforminc/magnet';
import faqAccordionData from './FAQAccordionData';

const AccordionItem = ({
  question, answer, isOpen, toggle
}) => {
  return (
    <div className='border-b border-navy-100 w-full mx-auto'>
      <div
        className='flex flex-row justify-between mx-auto custom-accordion-box items-center py-6 md:cursor-pointer'
        onClick={toggle}
      >
        <p className='font-circular text-xl font-medium line-height-2xl color-navy-700'>
          {question}
        </p>
        {isOpen ? <IconMinus className='w-8 h-8' /> : <IconPlus className='w-8 h-8' />}
      </div>
      {isOpen && (
      <p className='pb-6 font-circular text-xl line-height-2xl px-2 tracking-xxxs color-navy-700 '>
        {answer}
      </p>
      )}
    </div>
  );
};

const Accordion = () => {
  const [openItemIds, setOpenItemIds] = useState(new Set()); // Use IDs for open items
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleCount, setVisibleCount] = useState(3);

  const toggleAccordionItem = id => { // Use id
    const newOpenItemIds = new Set(openItemIds);
    if (newOpenItemIds.has(id)) {
      newOpenItemIds.delete(id);
    } else {
      newOpenItemIds.add(id);
    }
    setOpenItemIds(newOpenItemIds);
  };

  const filteredData = useMemo(() => {
    if (!searchTerm) {
      return faqAccordionData;
    }

    const lowerCaseSearchTerm = searchTerm.toLowerCase();

    return faqAccordionData.filter(item => {
      const questionMatch = item.question.toLowerCase().includes(lowerCaseSearchTerm);
      const answerMatch = item.answer.toLowerCase().includes(lowerCaseSearchTerm);
      return questionMatch || answerMatch;
    });
  }, [searchTerm]);

  const visibleData = filteredData.slice(0, visibleCount);

  const handleViewMore = () => {
    setVisibleCount(visibleCount + 3);
  };
  return (
    <div>
      <div className='flex flex-row border-b border-navy-100 w-full max-w-72 justify-center mx-3 items-center mb-10'>
        <IconMagnifyingGlass className='mr-2 w-5 h-5' />
        <input
          placeholder="Search what you're looking for"
          className='w-full max-w-72 py-4'
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>
      <div className='flex flex-col w-full'>
        {visibleData.map(item => (
          <AccordionItem
            key={item.id}
            id={item.id}
            question={item.question}
            answer={item.answer}
            isOpen={openItemIds.has(item.id)}
            toggle={() => toggleAccordionItem(item.id)}
            className='w-full'
          />
        ))}
      </div>
    </div>
  );
};

export default Accordion;
