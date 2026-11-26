/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import { IconArrowUpFromBracket, IconExclamationCircleFilled } from '@jotforminc/svg-icons';
import isEmpty from 'lodash/isEmpty';
import Dropzone from 'react-dropzone';
import cx from 'classnames';
import { t, translationRenderer } from '@jotforminc/translation';
import { setSelectedFile, setPostError } from '../../store/appActions';
import { humanizeFileSize } from '../../utils';
import { MAX_FILE_SIZE, UPLOAD_A_FILE, MAX_FILE_NUM } from '../../constants/fileConstants';
import { useAppDispatch, useAppState } from '../../store/appContext';

const Uploadzone = ({ setStep, setGFile }) => {
  const { selectedFile, postError } = useAppState();
  const dispatch = useAppDispatch();
  const [file, setFile] = useState(selectedFile ? [selectedFile] : null);
  const [onButton, setOnButton] = useState(false);
  const [errors, setErrors] = useState([]);

  const handleUploadFiles = acceptedFiles => {
    setErrors([]);
    const uploadedFiles = Array.from(acceptedFiles);
    if (!uploadedFiles || uploadedFiles.length === 0) return;

    let totalSize = 0;
    uploadedFiles.forEach(filet => {
      totalSize += filet.size;
    });

    if (totalSize > MAX_FILE_SIZE) {
      setErrors(prevErrors => [...prevErrors, {
        type: 'UploadError',
        msg: translationRenderer('Maximum allowed file size of [1[{fileSize}]] exceeded.')({
          renderer1: () => humanizeFileSize(MAX_FILE_SIZE)
        })
      }]);
      return;
    }

    if (uploadedFiles.every(filet => filet.type === 'application/pdf')) {
      if (uploadedFiles.length > 1) {
        setErrors(prevErrors => [...prevErrors, { type: 'UploadError', msg: t('Only one pdf file can be uploaded.') }]);
      } else {
        setFile(uploadedFiles);
        dispatch(setSelectedFile(uploadedFiles));
        setGFile(uploadedFiles);
        dispatch(setPostError(null));
        setStep(2);
      }
    } else if (uploadedFiles.every(filet => filet.type.startsWith('image/'))) {
      if (uploadedFiles.length > MAX_FILE_NUM) {
        setErrors(prevErrors => [...prevErrors, { type: 'UploadError', msg: t(`More than ${MAX_FILE_NUM} image file cannot be uploaded.`) }]);
      } else {
        setFile(uploadedFiles);
        dispatch(setSelectedFile(uploadedFiles));
        setGFile(uploadedFiles);
        dispatch(setPostError(null));
        setStep(2);
      }
    } else if (uploadedFiles.every(filet => filet.type === 'text/csv')) {
      if (uploadedFiles.length > 1) {
        setErrors(prevErrors => [...prevErrors, { type: 'UploadError', msg: t('Only one csv file can be uploaded.') }]);
      } else {
        setFile(uploadedFiles);
        dispatch(setSelectedFile(uploadedFiles));
        setGFile(uploadedFiles);
        dispatch(setPostError(null));
        setStep(2);
      }
    } else {
      setErrors(prevErrors => [...prevErrors, { type: 'UploadError', msg: t('Only one type is acceptable.') }]);
    }
  };

  useEffect(() => {
    setGFile(file);
  }, [file]);

  useEffect(() => {
    if (!isEmpty(postError)) {
      setErrors(prevErrors => [...prevErrors, { type: 'PostError', msg: t(postError) }]);
    }
  }, [postError]);

  return (
    <div className='flex justify-center for-tool lg:pt-7 lg:px-7 radius-2xl lg:border lg:border-navy-100 max-height'>
      <div className='w-full relative dropzone-wrapper uploadsize-for duration-300 shrink-0 cursor-pointer hover:bg-navy-10'>
        <Dropzone
          onDrop={acceptedFiles => handleUploadFiles(acceptedFiles)}
          maxFiles={20} // 20 for the error display
          accept={{
            'application/pdf': ['.pdf'],
            'image/png': ['.png'],
            'image/jpeg': ['.jpg', '.jpeg'],
            'text/csv': ['.csv']
          }}
          disabled={onButton}
        >
          {({ getRootProps, getInputProps }) => (
            <div className='w-full h-full flex items-center justify-start flex-col py-36 ' {...getRootProps()}>
              <div className='h-12 md:h-16 w-full max-w-76 flex items-center justify-center gap-6'>
                <IconArrowUpFromBracket className="color-blue-500 w-10 h-10 md:w-14 md:h-14" />
              </div>
              <p className={cx('mt-4 md:mt-6 mx-auto text-lg md:text-xl text-center color-navy-300')}>
                {t(UPLOAD_A_FILE)}
              </p>
              <p
                className={cx('text-md line-height-xl text-center px-8 color-navy-300 mt-4')}
                onMouseEnter={() => setOnButton(true)}
                onMouseLeave={() => setOnButton(false)}
              >
                {t('Choose a file to import your data png jpeg, jpg or pdf types are supported.')}
              </p>
              <input
                type="file"
                id="fileUploader"
                className="hidden"
                {...getInputProps()}
              />
            </div>
          )}
        </Dropzone>
        {!isEmpty(errors) && (
          <div className='absolute -bottom-16 bg-red-400 color-white flex h-8 flex-row items-center justify-center pl-2 pr-6 py-1 radius'>
            <IconExclamationCircleFilled className='w-6 h-6 mr-2' />
            <span>
              {errors[0].msg}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

Uploadzone.propTypes = {
  setStep: PropTypes.func.isRequired,
  setGFile: PropTypes.func.isRequired,
  postError: PropTypes.string.isRequired
};

export default Uploadzone;
