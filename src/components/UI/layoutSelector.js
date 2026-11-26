import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Button } from '@jotforminc/magnet';
import Layouts from '../../assets/app-layouts/app-layouts';

const ProductLayoutSettings = ({ layout, setLayoutWindow }) => {
  // eslint-disable-next-line no-unused-vars
  const [selectedLayout, setSelectedLayout] = useState(
    layout || Layouts[0]
  );

  return (
    <div className="layout-selector-container mx-auto relative h-12 md:h-64 w-full max-w-76 flex items-center justify-center bg-navy-75">
      <Button
        onClick={() => setLayoutWindow(true)}
        className="main-layout-button flex items-center justify-center h-12 md:h-64"
        fullWidth
        colorStyle="secondary"
        variant="ghost"
      >
        {selectedLayout.icon && (
        <selectedLayout.icon className="h-full w-full object-cover" />
        )}
      </Button>
    </div>
  );
};
ProductLayoutSettings.propTypes = {
  layout: PropTypes.string,
  setLayoutWindow: PropTypes.func.isRequired
};

export default ProductLayoutSettings;
