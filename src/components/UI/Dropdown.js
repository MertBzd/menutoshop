/* eslint-disable no-param-reassign */
/* eslint-disable react/prop-types */
import React, { forwardRef, memo } from 'react';
import { Dropdown as CommonDropdown } from '@jotforminc/uikit';
import { Button } from '@jotforminc/magnet';
import { classNames } from '@jotforminc/utils';
import { t } from '@jotforminc/translation';
import PropTypes from 'prop-types';
import { IconCaretDown } from '@jotforminc/svg-icons';

const Dropdown = ({
  placeholder,
  options,
  defaultValue,
  onOptionSelect,
  buttonRendererStyle,
  optionRendererStyle,
  containerRendererStyle
}) => {
  return (
    <CommonDropdown
      placeholder={placeholder}
      options={options}
      defaultValue={defaultValue}
      allowEmpty={true}
      popoverProps={{
        className: 'z-3',
        popoverOptions: {
          placement: 'bottom-start',
          modifiers: [
            { name: 'offset', options: { offset: [0, 4] } },
            {
              name: 'sameWidth',
              enabled: true,
              phase: 'beforeWrite',
              requires: ['computeStyles'],
              fn: ({ state }) => {
                state.styles.popper.width = `${state.rects.reference.width}px`;
              },
              effect: ({ state }) => {
                state.elements.popper.style.width = `${state.elements.reference.offsetWidth}px`;
              }
            }
          ]
        }
      }}
      ButtonRenderer={forwardRef(({ option: { text, value }, ...rest }, ref) => (
        <Button
          size="small"
          type="button"
          variant="outline"
          ref={ref}
          endIcon={() => <IconCaretDown name="caret_down" className='w-6 color-navy-700 -mt-0.5' />}
          {...rest}
          style={{ fontFamily: value }}
          className={classNames(
            buttonRendererStyle,
            'w-full h-12 justify-between bg-transparent border-navy-100 custom-shadow-box font-medium color-navy-300 text-sm'
          )}
        >
          <div className={classNames('flex items-center gap-2', optionRendererStyle)}>
            {t(text || placeholder)}
          </div>
        </Button>
      ))}
      ContainerRenderer={({ children }) => (
        <ul className={classNames('border overflow-y-auto max-h-64 border-navy-300 shadow-light-md', containerRendererStyle)}>
          {children}
        </ul>
      )}
      OptionRenderer={({ option: { text, value }, isSelected }) => (
        <Button
          size="small"
          variant="ghost"
          className={`radius-no bg-white w-full justify-start text-sm color-navy-300 font-medium hover:bg-navy-25 z-1 ${isSelected ? 'bg-blue-100' : ''}`}
          style={{ fontFamily: value }}
        >
          {text}
        </Button>
      )}
      onOptionSelect={option => onOptionSelect(option.text)}
    />
  );
};

Dropdown.propTypes = {
  placeholder: PropTypes.string,
  options: PropTypes.arrayOf(PropTypes.object).isRequired,
  defaultValue: PropTypes.oneOfType([PropTypes.string, PropTypes.number, PropTypes.object]),
  onOptionSelect: PropTypes.func.isRequired,
  buttonRendererStyle: PropTypes.string,
  optionRendererStyle: PropTypes.string,
  containerRendererStyle: PropTypes.string
};

export default memo(Dropdown);
