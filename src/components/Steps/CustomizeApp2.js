import React from 'react';
import PropTypes from 'prop-types';
import Dropzone from 'react-dropzone';
import isEmpty from 'lodash/isEmpty';
import {
  IconTrashFilled, IconChevronRight
} from '@jotforminc/svg-icons';
import { t } from '@jotforminc/translation';
import { Button } from '@jotforminc/magnet';
import {
  setLogoFile,
  setBgFile,
  setAppLayout, setColorScheme,
  setFontFamily,
  setProductLayout
} from '../../store/appActions';
import AppLayoutSelector from '../UI/AppLayoutSelector';
import { useAppDispatch, useAppState } from '../../store/appContext';
import { Layouts, getLayoutProps } from '../../assets/app-layouts/app-layouts';
import { AppColorStylings } from '../../constants/designConstants';

const CustomizeApp2 = ({ handleContinue, setStep }) => {
  const {
    logoFile, bgFile, appLayout
  } = useAppState();
  const dispatch = useAppDispatch();

  const handleUploadLogoFiles = acceptedFiles => {
    const uploadedFile = acceptedFiles?.[0];
    if (!uploadedFile) return;
    dispatch(setLogoFile(uploadedFile));
  };

  const handleUploadBgFiles = acceptedFiles => {
    const uploadedFile = acceptedFiles?.[0];
    if (!uploadedFile) return;
    dispatch(setBgFile(uploadedFile));
  };

  const handleAppLayout = layout => {
    dispatch(setAppLayout(layout));
  };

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
  const handleColorSchemeSelect = (scheme, fontColort, listBgColort) => {
    dispatch(setColorScheme(scheme, fontColort, listBgColort));
  };

  const handleProductLayout = layout => {
    dispatch(setProductLayout(layout));
  };

  const handleFontFamily = localfontFamily => {
    dispatch(setFontFamily(localfontFamily));
  };

  const handleStartOver = () => {
    dispatch(setLogoFile(null));
    dispatch(setBgFile(null));
    handleAppLayout(getLayoutProps(Layouts[0].value));
    handleColorSchemeSelect({
      ...AppColorStylings.default.appColors,
      overridingItemProps: JSON.stringify(AppColorStylings.default.overridingItemProps)
    },
    AppColorStylings.default.appColors.designatedItemFontColor,
    AppColorStylings.default.appColors.listBgColor);
    handleProductLayout('HR');
    handleFontFamily('Circular');
    setStep(5);
  };

  return (
    <div className='uploadsize mx-auto'>
      <div className='flex border border-blue-300 radius-2xl w-full h-full px-2 justify-center relative items-center overflow-hidden'>
        <div className='w-full h-full flex flex-col py-6 text-md lg:px-11'>
          <p className='hidden color-navy-700 font-bold text-xl font-circular lg:block'>Customize App</p>
          <div className="w-full justify-center h-full flex flex-col-reverse gap-4 lg:pl-16 lg:pr-14 lg:gap-5">
            <div className='w-full flex justify-center flex-row gap-7'>
              <div className='flex w-full flex-col justify-center items-center gap-2.5'>
                <div className='flex flex-col w-full'>
                  <p className='color-navy-700 text-sm mb-2 font-circular font-bold lg:text-md'>Layout</p>
                  <AppLayoutSelector layout={appLayout} handleAppLayout={handleAppLayout} />
                </div>
              </div>
            </div>
            <div className='flex flex-row w-full gap-4 lg:gap-32'>
              <div className='flex flex-col w-full h-full'>
                <p className='color-navy-700 text-sm mb-2 font-circular font-bold lg:text-md'>App Logo</p>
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
                    <div className='w-full h-full min-h-20 flex border border-navy-100 items-center flex-col radius lg:min-h-36' {...getRootProps()}>
                      <div className='w-full h-full mb-1 p-2 flex flex-col items-center justify-end radius'>
                        {!isEmpty(logoFile) && (
                        <>
                          <div className='flex justify-center items-center max-w-40 max-h-24 w-full h-full overflow-hidden radius'>
                            <img
                              src={URL.createObjectURL(logoFile)}
                              alt={logoFile.name}
                              className='w-full h-full object-contain radius-2xl"'
                            />
                          </div>
                          <div className='flex items-center radius justify-center'>
                            <Button
                              colorStyle="secondary"
                              onClick={e => removeLogoFile(e)}
                              startIcon={IconTrashFilled}
                              variant="ghost"
                              size='small'
                              className='bg-navy-100 border border-navy-100'
                            >
                              {t('Remove Image')}
                            </Button>
                          </div>
                        </>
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
              </div>
              <div className='flex flex-col w-full h-full'>
                <p className='color-navy-700 text-sm mb-2 font-circular font-bold lg:text-md'>Background Image</p>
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
                    <div className='w-full h-full min-h-36 flex border border-navy-100 items-center flex-col radius' {...getRootProps()}>
                      <div className='w-full h-full mb-1 p-2 flex flex-col items-center gap-1 justify-end radius'>
                        {!isEmpty(bgFile) && (
                          <>
                            <div className='flex justify-center items-center max-w-24 max-h-24 w-full h-full overflow-hidden radius'>
                              <img
                                src={URL.createObjectURL(bgFile)}
                                alt={bgFile.name}
                                className='w-full h-full max-w-24 max-h-20 object-fill radius-full lg:max-w-24'
                              />
                            </div>
                            <div className='flex items-center radius justify-center'>
                              <Button
                                colorStyle="secondary"
                                onClick={e => removeBgFile(e)}
                                startIcon={IconTrashFilled}
                                variant="ghost"
                                size='small'
                                className='bg-navy-100 border border-navy-100'
                              >
                                {t('Remove Image')}
                              </Button>
                            </div>
                          </>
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
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='flex flex-row  items-center justify-end w-full gap-4 mt-3'>
        <Button
          onClick={() => (handleStartOver())}
          colorStyle='secondary'
          disabled={false}
          loader={false}
        >
          {t('Start Over')}
        </Button>
        <Button
          endIcon={IconChevronRight}
          onClick={() => (handleContinue())}
          colorStyle='primary'
          disabled={false}
          loader={false}
        >
          {t('Continue')}
        </Button>
      </div>
    </div>
  );
};

CustomizeApp2.propTypes = {
  setStep: PropTypes.func.isRequired,
  resetFile: PropTypes.func.isRequired,
  handleContinue: PropTypes.func.isRequired
};

export default CustomizeApp2;
