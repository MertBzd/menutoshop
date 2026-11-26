export const SET_SELECTED_FILE = 'SET_SELECTED_FILE';
export const SET_COLOR_SCHEME = 'SET_COLOR_SCHEME';
export const SET_FONT_COLOR = 'SET_FONT_COLOR';
export const SET_LIST_BG_COLOR = 'SET_LIST_BG_COLOR';
export const SET_FONT_FAMILY = 'SET_FONT_FAMILY';
export const SET_LOGO_FILE = 'SET_LOGO_FILE';
export const SET_BG_FILE = 'SET_BG_FILE';
export const SET_PRODUCT_LAYOUT = 'SET_PRODUCT_LAYOUT';
export const SET_APP_LAYOUT = 'SET_APP_LAYOUT';
export const SET_APP_ID = 'SET_APP_ID';
export const SET_POST_ERROR = 'SET_POST_ERROR';

export const setSelectedFile = file => ({
  type: SET_SELECTED_FILE,
  payload: file
});

export const setColorScheme = (scheme, fontColor, listBgColor) => ({
  type: SET_COLOR_SCHEME,
  payload: scheme,
  fontColor,
  listBgColor
});

export const setFontColor = color => ({
  type: SET_FONT_COLOR,
  payload: color
});

export const setListBgColor = color => ({
  type: SET_LIST_BG_COLOR,
  payload: color
});

export const setFontFamily = fontFamily => ({
  type: SET_FONT_FAMILY,
  payload: fontFamily
});

export const setLogoFile = file => ({
  type: SET_LOGO_FILE,
  payload: file
});

export const setBgFile = file => ({
  type: SET_BG_FILE,
  payload: file
});

export const setProductLayout = layout => ({
  type: SET_PRODUCT_LAYOUT,
  payload: layout
});

export const setAppLayout = layout => ({
  type: SET_APP_LAYOUT,
  payload: layout
});

export const setAppId = appId => ({
  type: SET_APP_ID,
  payload: appId
});

export const setPostError = error => ({
  type: 'SET_POST_ERROR',
  payload: error
});
