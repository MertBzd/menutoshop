import React from 'react';
import PropTypes from 'prop-types';
import { AppProvider } from './appContext';

const AppProviders = ({ children }) => (
  <AppProvider>
    {children}
  </AppProvider>
);
AppProviders.propTypes = {
  children: PropTypes.node.isRequired
};

export default AppProviders;
