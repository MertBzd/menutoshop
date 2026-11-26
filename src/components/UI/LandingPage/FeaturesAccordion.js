/* eslint-disable jsx-a11y/img-redundant-alt */
/* eslint-disable jsx-a11y/no-noninteractive-element-interactions */
/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable no-undef */
/* eslint-disable @jotforminc/no-native-button */
/* eslint-disable camelcase */
/* eslint-disable react/prop-types */
/* eslint-disable react/button-has-type */
/* eslint-disable no-unused-vars */
/* eslint-disable max-len */
import React, { useState, useEffect, useRef } from 'react';
import AccordionData from './FeaturesAccordionData';

const AccordionItem = ({
  article, isOpen, onClick, setCurrentImage, currentImage
}) => {
  const contentStyle = isOpen
    ? { maxHeight: '600px', overflow: 'hidden', transition: 'max-height 0.3s ease-in-out' }
    : { maxHeight: 0, overflow: 'hidden', transition: 'max-height 0.3s ease-in-out' };

  const [progress, setProgress] = useState(0);
  const timerRef = useRef(null);
  const [loaderHeight, setLoaderHeight] = useState('44px');

  useEffect(() => {
    const handleResize = () => {
      if (window.matchMedia('(min-width: 64rem)').matches) {
        setLoaderHeight('262px');
      } else {
        setLoaderHeight('44px');
      }
    };

    handleResize();

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    clearInterval(timerRef.current);

    if (isOpen) {
      timerRef.current = setInterval(() => {
        setProgress(prevProgress => {
          const newProgress = prevProgress + 5;
          return newProgress <= 100 ? newProgress : 100;
        });
      }, 150);
    } else {
      setProgress(0);
    }

    return () => clearInterval(timerRef.current);
  }, [isOpen]);

  const handleClick = () => {
    onClick(article.id);
    setCurrentImage(article.articl_picture);
  };

  return (
    <div className="wrapper max-width w-full">
      <div className="question flex flex-row my-6 w-full relative lg:items-center" onClick={handleClick} style={{ cursor: 'pointer' }}>
        <div className='hidden lg:flex'>
          <div className="loader" style={{ height: isOpen ? `${loaderHeight}` : '44px', transition: 'height 0.3s ease-in-out' }}>
            <div className="progress-bar">
              <div className="completion-bar" style={{ height: `${progress}%`, transition: 'height 0.3s ease-in-out', transform: 'translateY(0%)' }} />
            </div>
          </div>
        </div>
        <div className='flex flex-col justify-center'>
          <div className='flex items-center'>
            <div className="loader lg:hidden" style={{ height: isOpen ? `${loaderHeight}` : '44px', transition: 'height 0.3s ease-in-out' }}>
              <div className="progress-bar">
                <div className="completion-bar" style={{ height: `${progress}%`, transition: 'height 0.3s ease-in-out', transform: 'translateY(0%)' }} />
              </div>
            </div>
            <h3 className="lp-menu-creation-title font-circular line-height-5xl font-bold text-2xl lg:text-4xl">{article.article_name}</h3>
          </div>
          <div className="answer-container w-full h-full" style={contentStyle}>
            <div className="content flex flex-col justify-center my-6">
              <div className='flex flex-col justify-center items-center'>
                <img src={article.articl_picture} className="w-80 object-contain h-68 mr-4 mb-2 lg:hidden" alt="Article Image" />
              </div>
              <div className="text flex flex-col">
                <p className="font-circular font-normal leading-7 px-4 text-md color-navy-500 lg:w-120 lg:line-height-2xl lg:text-xl lg:mr-2">{article.article_text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Accordion = ({ data }) => {
  const [openItemId, setOpenItemId] = useState(null);
  const [currentImage, setCurrentImage] = useState(data.length > 0 ? data[0].articl_picture : null);
  const [currentAccordionIndex, setCurrentAccordionIndex] = useState(0);
  const timerRef = useRef(null);

  const toggleAccordion = id => {
    setOpenItemId(openItemId === id ? null : id);
    setCurrentAccordionIndex(data.findIndex(item => item.id === id));
  };

  useEffect(() => {
    clearInterval(timerRef.current);

    const cycleAccordions = () => {
      setOpenItemId(data[currentAccordionIndex].id);
      setCurrentImage(data[currentAccordionIndex].articl_picture);

      timerRef.current = setTimeout(() => {
        setOpenItemId(null);
        setTimeout(() => {
          setCurrentAccordionIndex(prevIndex => (prevIndex + 1) % data.length);
        }, 300);
      }, 3500);
    };

    cycleAccordions();

    return () => clearTimeout(timerRef.current);
  }, [currentAccordionIndex, data]);
  return (
    <div className='flex flex-row mt-6 w-full justify-center items-center'>
      <div className='hidden lg:flex'>
        <img src={currentImage} className="lp-whats-tool-images object-contain lg:mr-4" alt="Current Article Image" />
      </div>
      <div className=''>
        {data.map(article => (
          <AccordionItem
            key={article.id}
            article={article}
            isOpen={openItemId === article.id}
            onClick={toggleAccordion}
            setCurrentImage={setCurrentImage}
          />
        ))}
      </div>
    </div>
  );
};

export default Accordion;
