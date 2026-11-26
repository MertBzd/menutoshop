import {
  SET_SELECTED_FILE,
  SET_COLOR_SCHEME,
  SET_FONT_COLOR,
  SET_LIST_BG_COLOR,
  SET_FONT_FAMILY,
  SET_LOGO_FILE,
  SET_BG_FILE,
  SET_PRODUCT_LAYOUT,
  SET_APP_LAYOUT,
  SET_APP_ID,
  SET_POST_ERROR
} from './appActions';

const appReducer = (state, action) => {
  switch (action.type) {
    case SET_SELECTED_FILE:
      const file = action.payload;
      return {
        ...state,
        selectedFile: file
      };
    case SET_COLOR_SCHEME:
      return {
        ...state, colorScheme: action.payload, fontColor: action.fontColor, listBgColor: action.listBgColor
      };
    case SET_FONT_COLOR:
      return { ...state, fontColor: action.payload };
    case SET_LIST_BG_COLOR:
      return { ...state, listBgColor: action.payload };
    case SET_FONT_FAMILY:
      return { ...state, fontFamily: action.payload };
    case SET_LOGO_FILE:
      return { ...state, logoFile: action.payload };
    case SET_BG_FILE:
      return { ...state, bgFile: action.payload };
    case SET_PRODUCT_LAYOUT:
      return { ...state, productLayout: action.payload };
    case SET_APP_LAYOUT:
      return { ...state, appLayout: action.payload };
    case SET_APP_ID:
      return { ...state, appId: action.payload };
    case SET_POST_ERROR:
      return { ...state, postError: action.payload };
    default:
      return state;
  }
};

export default appReducer;
