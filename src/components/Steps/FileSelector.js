/* eslint-disable no-console */
/* eslint-disable import/no-extraneous-dependencies */
/* eslint-disable max-len */
import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import cx from 'classnames';
import PDFViewer from './PDFViewer';
import { postMenuFile } from '../../api';
import { setAppId, setSelectedFile, setPostError } from '../../store/appActions';
import { useAppDispatch, useAppState } from '../../store/appContext';
import AfterDropzone from './AfterDropzone';
import Uploadzone from './Uploadzone';
import ViewImages from './ViewImages';
import CustomizeApp from './CustomizeApp';
import LoadingAnim from '../UI/LoadingAnim';

const FileSelector = ({ className }) => {
  const {
    selectedFile
  } = useAppState();
  const dispatch = useAppDispatch();
  const [file, setFile] = useState(selectedFile ? [selectedFile] : null);
  const [step, setStep] = useState(1);
  const [response, setResponse] = useState(null);

  const resetFile = () => {
    setFile(null);
    dispatch(setSelectedFile(null));
    setStep(1);
  };

  useEffect(() => {
    if (selectedFile && selectedFile.length > 0) {
      setFile(Array.from(selectedFile));
    }
  }, [selectedFile]);

  const handleContinue = async () => {
    if (!selectedFile || selectedFile.length === 0) return;

    const formData = new FormData();
    const filesArray = Array.isArray(selectedFile) ? selectedFile : [selectedFile];

    filesArray.forEach(filet => {
      formData.append('menu[]', filet);
    });
    try {
      setStep(5);
      const localresponse = await postMenuFile(formData);
      dispatch(setAppId(localresponse.appId));
      setResponse(localresponse);
    } catch (err) {
      resetFile();
      dispatch(setPostError(err.data.message));
    }
  };

  useEffect(() => {
    if (response) {
      setStep(6);
    }
  }, [response]);

  return (
    <div className={cx(className, 'w-full')}>
      {step === 1 && (
        <Uploadzone setStep={setStep} setGFile={setFile} />
      )}
      { step === 2 && (
        <AfterDropzone setStep={setStep} handleContinue={handleContinue} />
      )}
      { step === 3 && (
        <ViewImages
          files={file} setStep={setStep} resetFile={resetFile}
          handleContinue={handleContinue}
        />
      )}
      { step === 4 && (
      <PDFViewer
        file={file[0]}
        customRadius='radius-16'
        chatPagination
        className='chat-with-pdf-viewer pb-24 md:pb-32'
        customPageClass='mx-5 my-0 radius-16'
        withFileName
        resetFile={resetFile}
        setStep={setStep}
        handleContinue={handleContinue}
      />
      )}
      { step === 5 && (
        <LoadingAnim />
      ) }
      { step === 6 && (
        <CustomizeApp setStep={setStep} handleContinue={handleContinue} />
      ) }
    </div>
  );
};

FileSelector.propTypes = {
  className: PropTypes.string
};

FileSelector.defaultProps = {
  className: ''
};

export default FileSelector;
