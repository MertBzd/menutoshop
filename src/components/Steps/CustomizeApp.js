/* eslint-disable no-unused-vars */
import React, {
  useState, useRef, useCallback, useMemo
} from 'react';
import PropTypes from 'prop-types';
import Dropzone from 'react-dropzone';
import isEmpty from 'lodash/isEmpty';
import {
  IconTrashFilled, IconXmarkSm, IconArrowUpFromBracket, IconProductStoreBuilderColorBorder, IconShareNodesFilled, IconArrowRotateRight
} from '@jotforminc/svg-icons';
import { t } from '@jotforminc/translation';
import { Button } from '@jotforminc/magnet';
import { getBaseURL } from '@jotforminc/router-bridge';
import { handleCustomNavigation } from '@jotforminc/utils';
import ColorScheme from '../UI/ColorScheme';
import {
  setLogoFile, setBgFile, setColorScheme, setFontFamily,
  setProductLayout, setListBgColor, setFontColor, setAppLayout
} from '../../store/appActions';
import { FONT_FAMILY, AppColorStylings } from '../../constants/designConstants';
import Dropdown from '../UI/Dropdown';
import CustomColorPicker from '../UI/CustomColorPicker';
import ProductLayoutSelector from '../UI/ProductLayoutSelector';
import { useAppDispatch, useAppState } from '../../store/appContext';
import { Layouts, getLayoutProps } from '../../assets/app-layouts/app-layouts';
import AppLayoutSelector from '../UI/AppLayoutSelector';
import {
  postColorScheme, postFontFamily, postFontColor, postlistBgColor,
  postLogoImage,
  postBgImage,
  postProductLayout,
  postAppLayout
} from '../../api/index';
import LivePreview from '../UI/LivePreview/LivePreview';

const CustomizeApp = ({ setStep, handleContinue }) => {
  const {
    fontColor, listBgColor, fontFamily, productLayout, appLayout, logoFile, bgFile, appId, colorScheme
  } = useAppState();
  const dispatch = useAppDispatch();
  const defaultPhoneProps = {
    lastInteractedPageID: '',
    selectedItemID: '',
    livePreviewStatus: '',
    updatedAt: '',
    isAppReady: true,
    scope: '',
    appURL: `${getBaseURL()}/app/${appId}?nojump=1&forceMobileDevice=1#preview`,
    appHeaderBgColor: '#DFDFFF',
    handlePhoneFrameLoad: f => f
  };
  const [phoneProps, setPhoneProps] = useState(defaultPhoneProps);
  const [mobilePreview, setMobilePreview] = useState(false);
  const targetDivRef = useRef(null);

  const memoizedDefaultValue = useMemo(() => FONT_FAMILY.find(font => font.text === fontFamily)?.value,
    [FONT_FAMILY, fontFamily]
  );
  const memoizedFontFamily = useMemo(() => FONT_FAMILY, []);
  const scrollToTop = () => {
    if (targetDivRef.current) {
      targetDivRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePostData = async (endpoint, data, updateProps = {}) => {
    if (!data) return;
    try {
      const formData = new FormData();
      formData.append('appId', appId);
      Object.entries(data).forEach(([key, value]) => formData.append(key, value));
      await endpoint(formData);
      setPhoneProps(prevProps => ({
        ...prevProps,
        updatedAt: new Date().toISOString(),
        ...updateProps
      }));
    } catch (err) {
      console.log('Error:', err);
    }
  };

  const handleColorSchemeSelect = useCallback((scheme, fontColort, listBgColort) => {
    dispatch(setColorScheme(scheme, fontColort, listBgColort));
    handlePostData(postColorScheme, { colorScheme: JSON.stringify(scheme) }, { appHeaderBgColor: scheme.appHeaderBgColor });
  }, []);

  const handleProductLayout = useCallback(layout => {
    dispatch(setProductLayout(layout));
    handlePostData(postProductLayout, { productLayout: layout });
  }, []);

  const handleListBgColor = useCallback(color => {
    dispatch(setListBgColor(color));
    handlePostData(postlistBgColor, { listBgColor: color });
  }, []);

  const handleFontColor = useCallback(color => {
    dispatch(setFontColor(color));
    handlePostData(postFontColor, { fontColor: color });
  }, []);

  const handleFontFamily = useCallback(localfontFamily => {
    dispatch(setFontFamily(localfontFamily));
    handlePostData(postFontFamily, { fontFamily: localfontFamily });
  }, []);

  const handleAppLayout = useCallback(layout => {
    dispatch(setAppLayout(layout));
    handlePostData(postAppLayout, { appLayout: JSON.stringify(layout) });
  }, []);

  const handleUploadLogoFiles = useCallback(acceptedFiles => {
    const uploadedFile = acceptedFiles?.[0];
    if (!uploadedFile) return;
    dispatch(setLogoFile(uploadedFile));
    handlePostData(postLogoImage, { appLogo: uploadedFile });
  }, []);

  const handleUploadBgFiles = useCallback(acceptedFiles => {
    const uploadedFile = acceptedFiles?.[0];
    if (!uploadedFile) return;
    dispatch(setBgFile(uploadedFile));
    handlePostData(postBgImage, { bgFile: uploadedFile });
  }, []);

  const removeLogoFile = e => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(setLogoFile(null));
  };

  const removeBgFile = e => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(setBgFile(null));
  };

  const handleStartOver = async () => {
    try {
      const defaultColors = AppColorStylings.default.appColors;
      const overridingProps = JSON.stringify(AppColorStylings.default.overridingItemProps);
      await handlePostData(postColorScheme, {
        colorScheme: JSON.stringify({
          ...defaultColors,
          overridingItemProps: overridingProps
        })
      }, { appHeaderBgColor: defaultColors.appHeaderBgColor });
      await handlePostData(postFontColor, { fontColor: defaultColors.designatedItemFontColor });
      await handlePostData(postlistBgColor, { listBgColor: defaultColors.listBgColor });
      await handlePostData(postLogoImage, { appLogo: null });
      await handlePostData(postBgImage, { bgFile: null });
      await handlePostData(postAppLayout, { appLayout: JSON.stringify(getLayoutProps(Layouts[0].value)) });
      await handlePostData(postProductLayout, { productLayout: 'V2C' });
      await handlePostData(postFontFamily, { fontFamily: 'Circular' });

      dispatch(setColorScheme(({
        ...defaultColors,
        overridingItemProps: overridingProps
      }), defaultColors.designatedItemFontColor, defaultColors.listBgColor));
      dispatch(setLogoFile(null));
      dispatch(setBgFile(null));
      dispatch(setAppLayout(getLayoutProps(Layouts[0].value)));
      dispatch(setProductLayout('V2C'));
      dispatch(setFontFamily('Circular'));
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <div className='w-full max-width mx-auto px-5 lg:px-8 max-height'>
      <div className='flex w-full for-tool lg:py-7 lg:pl-7 radius-2xl lg:border lg:border-navy-100'>
        <div
          className={`flex border border-blue-300 radius-2xl w-full h-120 px-2 justify-center items-center ${mobilePreview ? 'overflow-y-hidden' : 'overflow-y-scroll'} relative`}
          ref={targetDivRef}
        >
          <div className='w-full h-full flex flex-col py-6 text-md lg:px-11'>
            <div className='flex justify-between'>
              <p className='color-navy-700 font-bold text-xl font-circular'>{t('Customize App')}</p>
              <Button
                onClick={() => (handleStartOver())}
                colorStyle='secondary'
                disabled={false}
                loader={false}
                startIcon={IconArrowRotateRight}
              >
                {t('Start Over')}
              </Button>
            </div>
            <div className="w-full mt-3 items-center h-full flex flex-col ">
              <div className='w-full flex justify-center flex-col gap-7 lg:gap-12 '>
                <div className='flex flex-col justify-center items-center gap-2.5 lg:justify-start lg:items-start'>
                  <div className='flex flex-col w-full'>
                    <p className='color-navy-700 text-sm mb-2 font-circular font-bold lg:text-md'>{t('Color Scheme')}</p>
                    <ColorScheme colorScheme={colorScheme} updateDefaultColor={handleColorSchemeSelect} />
                  </div>
                  <div className='flex flex-col-reverse justify-center items-center gap-2.5 lg:flex-col lg:justify-start lg:items-start'>
                    <div className='w-full justify-center items-center gap-2.5 lg:flex lg:flex-col lg:flex-col'>
                      <div className='flex flex-col w-full'>
                        <p className='color-navy-700 text-sm mb-2 font-circular font-bold lg:text-md'>{t('Layout')}</p>
                        <AppLayoutSelector layout={appLayout} handleAppLayout={handleAppLayout} />
                      </div>
                    </div>
                    <div className='flex flex-col w-full gap-6 mt-6 lg:flex-col'>
                      <div className='flex flex-row-reverse gap-3 lg:flex-row lg:gap-12'>
                        <div className='flex flex-col w-full'>
                          <p className='color-navy-700 text-sm mb-2 font-circular font-bold lg:text-md'>{t('Background Color')}</p>
                          <CustomColorPicker prop="inputListBgColor" value={listBgColor} onChange={handleListBgColor} />
                        </div>
                        <div className='flex flex-col w-full'>
                          <p className='color-navy-700 text-sm mb-2 font-circular font-bold lg:text-md'>{t('Font Color')}</p>
                          <CustomColorPicker prop="inputTextColor" value={fontColor} onChange={handleFontColor} />
                        </div>
                      </div>
                      <div className='flex flex-row-reverse gap-3 lg:flex-row lg:gap-12'>
                        <div className='flex flex-col w-full'>
                          <p className='color-navy-700 text-sm mb-2 font-circular font-bold lg:text-md'>{t('Column')}</p>
                          <ProductLayoutSelector onLayoutChange={handleProductLayout} initialLayout={productLayout} />
                        </div>
                        <div className='flex flex-col w-full'>
                          <p className='color-navy-700 text-sm mb-2 font-circular font-bold lg:text-md'>{t('Font Family')}</p>
                          <Dropdown
                            options={memoizedFontFamily}
                            defaultValue={memoizedDefaultValue}
                            onOptionSelect={handleFontFamily}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className='w-full flex-row flex gap-2 lg:flex lg:flex-row lg:mb-6 lg:gap-3'>
                  <div className='flex flex-col w-full h-full'>
                    <p className='color-navy-700 text-sm mb-2 font-circular font-bold lg:text-md'>{t('App Logo')}</p>
                    <Dropzone
                      onDrop={acceptedFiles => handleUploadLogoFiles(acceptedFiles)}
                      maxFiles={1}
                      accept={{
                        'image/png': ['.png'],
                        'image/jpeg': ['.jpg', '.jpeg']
                      }}
                      disabled={false}
                    >
                      {({ getRootProps, getInputProps }) => (
                        <div className='w-full min-h-20 flex border border-navy-100 items-center flex-col radius lg:min-h-28' {...getRootProps()}>
                          <div className='w-full h-full p-2 flex flex-row items-center justify-center radius hover:bg-navy-25 lg:h-28'>
                            {!isEmpty(logoFile) && (
                            <>
                              <div className='flex justify-center items-center max-w-24 mx-auto lg:max-h-24 max-h-14 w-full h-full overflow-hidden radius lg:max-w-60'>
                                <img
                                  src={URL.createObjectURL(logoFile)}
                                  alt={logoFile.name}
                                  className='w-full h-full object-cover'
                                />
                              </div>
                            </>
                            )}
                            {isEmpty(logoFile) && (
                            <div className='flex flex-col items-center justify-center'>
                              <IconArrowUpFromBracket className='h-9 w-9 color-blue-500' />
                              <p className='color-navy-700 font-circular text-sm font-medium lg:line-height-xl'>UPLOAD YOUR FILE</p>
                            </div>
                            )}
                          </div>
                          <input
                            type="file"
                            id="fileUploader"
                            className="hidden"
                            {...getInputProps()}
                          />
                        </div>
                      )}
                    </Dropzone>
                    {!isEmpty(logoFile) && (
                    <div className='flex items-center radius lg:flex lg:items-end mt-2'>
                      <Button
                        colorStyle="secondary"
                        onClick={e => { removeLogoFile(e); handlePostData(postLogoImage, { appLogo: null }); }}
                        startIcon={IconTrashFilled}
                        variant="ghost"
                        size='small'
                        className='bg-navy-100 border border-navy-100'
                      >
                        {t('Remove Image')}
                      </Button>
                    </div>
                    )}
                  </div>
                  <div className='flex flex-col w-full h-full'>
                    <p className='color-navy-700 text-sm mb-2 font-circular font-bold lg:text-md'>{t('Background Image')}</p>
                    <Dropzone
                      onDrop={acceptedFiles => handleUploadBgFiles(acceptedFiles)}
                      maxFiles={1}
                      accept={{
                        'image/png': ['.png'],
                        'image/jpeg': ['.jpg', '.jpeg']
                      }}
                      disabled={false}
                    >
                      {({ getRootProps, getInputProps }) => (
                        <div className='w-full min-h-20 flex border border-navy-100 items-center flex-col radius lg:min-h-28' {...getRootProps()}>
                          <div className='w-full h-full p-2 flex flex-row items-center justify-center radius hover:bg-navy-25 lg:h-28'>
                            {!isEmpty(bgFile) && (
                            <>
                              <div className='flex justify-center items-center max-w-24 mx-auto lg:max-h-24 max-h-14 w-full h-full overflow-hidden radius lg:max-w-60'>
                                <img
                                  src={URL.createObjectURL(bgFile)}
                                  alt={bgFile.name}
                                  className='w-full h-full object-cover'
                                />
                              </div>
                            </>
                            )}
                            {isEmpty(bgFile) && (
                            <div className='flex flex-col items-center justify-center'>
                              <IconArrowUpFromBracket className='h-9 w-9 color-blue-500' />
                              <p className='color-navy-700 font-circular text-sm font-medium lg:line-height-xl'>UPLOAD YOUR FILE</p>
                            </div>
                            )}
                          </div>
                          <input
                            type="file"
                            id="fileUploader"
                            className="hidden"
                            {...getInputProps()}
                          />
                        </div>
                      )}
                    </Dropzone>
                    {!isEmpty(bgFile) && (
                    <div className='flex items-center radius lg:flex lg:items-end mt-2'>
                      <Button
                        colorStyle="secondary"
                        onClick={e => { removeBgFile(e); handlePostData(postBgImage, { bgFile: null }); }}
                        startIcon={IconTrashFilled}
                        variant="ghost"
                        size='small'
                        className='bg-navy-100 border border-navy-100'
                      >
                        {t('Remove Image')}
                      </Button>
                    </div>
                    )}
                  </div>
                </div>
                <div className='w-full flex justify-end lg:hidden'>
                  <Button
                    colorStyle="secondary"
                    rounded
                    variant="outline"
                    className='outline-4 outline-navy-200'
                    onClick={() => { setMobilePreview(true); scrollToTop(); }}
                  >
                    Preview
                  </Button>
                </div>
                <div>
                  <div className={`${mobilePreview ? 'block' : 'hidden'} w-full max-h-120 overflow-y-scroll absolute top-16 left-0`}>
                    <div className='w-full max-height-for-preview flex justify-center items-center'>
                      <LivePreview phoneProps={phoneProps} />
                    </div>
                  </div>
                  <div className={`${mobilePreview ? 'block' : 'hidden'} absolute top-16 right-3 for-index`}>
                    <Button
                      colorStyle="error"
                      size="small"
                      startIcon={IconXmarkSm}
                      onClick={() => setMobilePreview(false)}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className='hidden w-10/12 max-h-120 overflow-hidden lg:block'>
          <div className='w-full flex justify-center items-center'>
            <LivePreview phoneProps={phoneProps} />
          </div>
        </div>
      </div>
      <div className='flex flex-row  items-center justify-end w-full gap-4 mt-3 mb-4'>
        <Button
          startIcon={IconShareNodesFilled}
          colorStyle='success'
          disabled={false}
          onClick={() => { handleCustomNavigation(`${getBaseURL()}/app/${appId}`); }}
        >
          {t('Publish')}
        </Button>
        <Button
          startIcon={IconProductStoreBuilderColorBorder}
          colorStyle='primary'
          disabled={false}
          onClick={() => { handleCustomNavigation(`${getBaseURL()}/app/build/${appId}`); }}
        >
          {t('Edit Store')}
        </Button>
      </div>
    </div>
  );
};

CustomizeApp.propTypes = {
  setStep: PropTypes.func.isRequired,
  handleContinue: PropTypes.func.isRequired
};

export default CustomizeApp;
