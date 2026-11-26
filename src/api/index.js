import { RequestLayer, Interceptors } from '@jotforminc/request-layer';

const apiLayer = new RequestLayer('/intern-api/', {
  interceptorConfig: {
    teamID: global.teamID,
    customResponseInterceptors: [Interceptors.requestManagerResponseNormalizer]
  }
});

export const postMenuFile = payload => apiLayer.post('menuToStore', payload);
export const postColorScheme = payload => apiLayer.post('changeColorSchemeOfApp', payload);
export const postFontFamily = payload => apiLayer.post('changeFontFamilyOfApp', payload);
export const postFontColor = payload => apiLayer.post('changeFontColorOfApp', payload);
export const postlistBgColor = payload => apiLayer.post('changeListBgColorOfApp', payload);
export const postAppLayout = payload => apiLayer.post('changeAppLayoutOfApp', payload);
export const postProductLayout = payload => apiLayer.post('changeProductLayoutOfApp', payload);
export const postLogoImage = payload => apiLayer.post('changeAppLogoOfApp', payload);
export const postBgImage = payload => apiLayer.post('changeAppBgImageOfApp', payload);
