/* eslint-disable react/button-has-type */
/* eslint-disable @jotforminc/no-native-button */
import React, { memo, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { IconGrid2Filled, IconSquareFilled, IconRowTwoFilled } from '@jotforminc/svg-icons';

const ProductLayoutSelector = ({ initialLayout, onLayoutChange }) => {
  // eslint-disable-next-line no-unused-vars
  const [selectedLayout, setSelectedLayout] = useState(initialLayout || 'V2C');
  useEffect(() => {
    setSelectedLayout(initialLayout);
  }, [initialLayout]);

  const handleLayoutClick = layout => {
    setSelectedLayout(layout);
    onLayoutChange(layout);
  };

  const layouts = [
    { id: 'HR', label: 'Single Column', icon: () => <IconRowTwoFilled className='h-8 w-8 bold color-navy-700' /> },
    { id: 'V2C', label: 'Two Columns', icon: () => <IconGrid2Filled className='h-8 h-8 bold color-navy-700' /> },
    { id: 'V3C', label: 'Three Columns', icon: () => <IconSquareFilled className='w-8 h-8 bold color-navy-700' /> }
  ];

  return (
    <div className='flex flex-row items-center justify-center items-center custom-shadow-box border radius border-navy-100 w-full h-full'>
      {layouts.map(layout => (
        <button
          key={layout.id}
          onClick={() => handleLayoutClick(layout.id)} className={`${selectedLayout === layout.id ? 'bg-navy-75' : 'bg-transparent'} flex justify-center items-center w-full h-full`}
        >
          <layout.icon />
        </button>
      ))}
    </div>
  );
};
ProductLayoutSelector.propTypes = {
  initialLayout: PropTypes.string,
  onLayoutChange: PropTypes.func.isRequired
};

export default memo(ProductLayoutSelector);
