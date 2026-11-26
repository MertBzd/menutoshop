/* eslint-disable jsx-a11y/click-events-have-key-events */
/* eslint-disable jsx-a11y/interactive-supports-focus */
/* eslint-disable max-len */
/* eslint-disable no-unused-vars */
import React, { memo, useEffect, useState } from 'react';
import isEmpty from 'lodash/isEmpty';
import PropTypes from 'prop-types';
import { Layouts, getLayoutProps } from '../../assets/app-layouts/app-layouts';

const AppLayoutSelector = ({ layout, handleAppLayout }) => {
  const [selectedLayout, setSelectedLayout] = useState(Layouts.find(item => item.value === layout.value || Layouts[0]));
  useEffect(() => {
    if (isEmpty(layout)) return;
    setSelectedLayout(Layouts.find(item => item.value === layout.value));
  }, [layout]);

  const handleLayoutClick = currentLayout => {
    setSelectedLayout(currentLayout);
    handleAppLayout(getLayoutProps(currentLayout.value));
  };

  return (
    <div className="layout-selector-container grid cols-4 justify-start gap-3">
      {Layouts.map(currentLayout => (
        <div
          key={currentLayout.label} role='button' className="main-layout-button p-0.5 shrink-0 flex flex-col start justify-center w-full mb-2"
          onClick={() => handleLayoutClick(currentLayout)}
        >
          <div className='relative'>
            <img src={currentLayout.icon} className="w-full object-contain custom-shadow-box" alt={currentLayout.label} />
            <div className={`${selectedLayout === currentLayout ? '' : 'hidden'} z-1 absolute w-3 h-3 top-0 left-0 for-boxsizing bg-blue-500 bg-opacity-10 border border-purple-500 radius`} />
          </div>
          <p className='font-circular color-navy-500 font-medium text-sm mt-0.5 h-9'>{currentLayout.label}</p>
        </div>
      ))}
    </div>
  );
};

AppLayoutSelector.propTypes = {
  layout: PropTypes.object,
  handleAppLayout: PropTypes.func.isRequired
};

export default memo(AppLayoutSelector);
