import React, { createContext, useContext, useReducer } from 'react';
import PropTypes from 'prop-types';
import appReducer from './appReducer';
import { Layouts, getLayoutProps } from '../assets/app-layouts/app-layouts';
import { AppColorStylings } from '../constants/designConstants';

const initialState = {
  selectedFile: null,
  colorScheme: {
    ...AppColorStylings.default.appColors,
    overridingItemProps: JSON.stringify(AppColorStylings.default.overridingItemProps)
  },
  fontColor: AppColorStylings.default.appColors.appFontColor,
  listBgColor: AppColorStylings.default.appColors.listBgColor,
  fontFamily: 'Circular',
  logoFile: null,
  bgFile: null,
  productLayout: 'V2C',
  appLayout: getLayoutProps(Layouts[0].value),
  appId: null,
  postError: null
};

const AppContext = createContext(initialState);

const AppProvider = ({ children }) => {
  const [appState, appDispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ appState, appDispatch }}>
      {children}
    </AppContext.Provider>
  );
};

AppProvider.propTypes = {
  children: PropTypes.node.isRequired
};

const useAppDispatch = () => useContext(AppContext).appDispatch;
const useAppState = () => useContext(AppContext).appState;

export { AppProvider, useAppState, useAppDispatch };
