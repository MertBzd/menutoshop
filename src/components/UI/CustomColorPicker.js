import React, { memo, useState, useEffect } from 'react';
import { ColorPicker } from '@jotforminc/magnet';
import PropTypes from 'prop-types';

const CustomColorPicker = ({
  // eslint-disable-next-line no-unused-vars
  prop,
  disabled = false,
  onChange,
  value,
  defaultColor = '#FFFFFF'
}) => {
  const [color, setColor] = useState(value || defaultColor);
  const [inputValue, setInputValue] = useState(value || color);
  useEffect(() => {
    setColor(value || defaultColor);
    setInputValue(value || defaultColor);
  }, [value]);

  let changeTimer;

  useEffect(() => {
    return () => {
      clearTimeout(changeTimer);
    };
  }, [changeTimer]);

  const handleColorChange = code => {
    clearTimeout(changeTimer);
    setColor(code.toUpperCase());
    setInputValue(code.toUpperCase());
    onChange(code.toUpperCase());
  };

  const rgbToHex = (r, g, b) => {
    const toHex = num => num.toString(16).padStart(2, '0').toUpperCase();
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
  };

  const handleTextChange = e => {
    const hex3Char = /^#([a-fA-F0-9]{3})$/;
    const hex6Char = /^#([a-fA-F0-9]{6})$/;
    const rgbRegex = /^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/;
    const text = e.target.value.trim();
    setInputValue(text);
    if (hex3Char.test(text)) {
      const newHex = `#${[...text.slice(1)].map(c => c + c).join('')}`.toUpperCase();
      setColor(newHex);
      setInputValue(newHex);
      if (onChange) onChange(newHex);
    } else if (hex6Char.test(text)) {
      setColor(text.toUpperCase());
      setInputValue(text.toUpperCase());
      if (onChange) onChange(text.toUpperCase());
    } else {
      const match = text.match(rgbRegex);
      if (match) {
        // eslint-disable-next-line no-unused-vars
        const [_, r, g, b] = match.map(Number);
        if (r <= 255 && g <= 255 && b <= 255) {
          const hex = rgbToHex(r, g, b);
          setColor(hex);
          setInputValue(hex);
          if (onChange) onChange(hex);
        }
      }
    }
  };

  return (
    <div className=" w-full flex bg-transparent items-center custom-shadow-box border border-navy-100 text-sm radius h-12 radius">
      <div className='w-full h-full'>
        <input
          type="text" name="" id=""
          className='pl-2 w-full h-full color-navy-300 font-medium text-sm '
          onChange={handleTextChange}
          value={inputValue}
        />
      </div>
      <div className='w-8 pr-2 pt-0.5'>
        <ColorPicker
          color={color}
          disableAlpha
          onChange={handleColorChange}
          disabled={disabled}
          className=''
        />
      </div>
    </div>
  );
};

CustomColorPicker.propTypes = {
  prop: PropTypes.string.isRequired,
  disabled: PropTypes.bool,
  onChange: PropTypes.func,
  value: PropTypes.string,
  defaultColor: PropTypes.string
};

export default memo(CustomColorPicker);
