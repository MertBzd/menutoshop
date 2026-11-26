/* eslint-disable no-unused-vars */
/* eslint-disable jsx-a11y/click-events-have-key-events */
import React, { memo, useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { AppColorStylings } from '../../constants/designConstants';

const ColorScheme = ({ colorScheme, updateDefaultColor }) => {
  const [selectedTheme, setSelectedTheme] = useState('default');

  useEffect(() => {
    const foundTheme = Object.entries(AppColorStylings).find(([key, value]) => {
      return JSON.stringify(value.overridingItemProps) === colorScheme.overridingItemProps;
    });
    if (foundTheme) {
      setSelectedTheme(foundTheme[0]);
    }
  }, [colorScheme]);

  const handleColorSchemeSelect = key => {
    setSelectedTheme(key);
    updateDefaultColor({
      ...AppColorStylings[key].appColors,
      overridingItemProps: JSON.stringify(AppColorStylings[key].overridingItemProps)
    },
    AppColorStylings[key].appColors.designatedItemFontColor,
    AppColorStylings[key].appColors.listBgColor);
  };

  return (
    <div className="flex flex-row w-full p-2 gap-0.5 border border-navy-100 justify-between custom-shadow-box-for-app radius lg:border-0 lg:gap-0.5 lg:p-0">
      {Object.entries(AppColorStylings).map(([key, { appPaletteColors }]) => (
        <div className="relative">
          <div
            key={key}
            onClick={() => handleColorSchemeSelect(key)}
            className="flex w-8 h-8 p-1 cursor-pointer lg:w-11 lg:h-11 focus:border-2 radius"
            style={{ backgroundColor: appPaletteColors.borderColor }}
          >

            <div className="flex justify-end w-12 bg-white radius" style={{ backgroundColor: appPaletteColors.backgroundColor }}>
              <div className="flex items-center align center radius w-full">
                <p className='w-full text-center text-xxs font-medium' style={{ color: appPaletteColors.fontColor }}>A</p>
              </div>
            </div>
          </div>
          <div className={`${key === selectedTheme ? '' : 'hidden'} z-1 absolute top-0 left-0 w-8 h-8 lg:w-11 lg:h-11 bg-blue-500 bg-opacity-10 radius border border-blue-500`} />
        </div>
      ))}
    </div>
  );
};
ColorScheme.propTypes = {
  updateDefaultColor: PropTypes.func.isRequired,
  colorScheme: PropTypes.object
};

export default memo(ColorScheme);
