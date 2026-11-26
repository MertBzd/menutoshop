import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import {
  IconDocumentPdfFilled, IconDocumentCsvFilled, IconImageFilled, IconChevronRight
} from '@jotforminc/svg-icons';
import { Button } from '@jotforminc/magnet';
import { t } from '@jotforminc/translation';
import { useAppDispatch, useAppState } from '../../store/appContext';
import { setSelectedFile } from '../../store/appActions';
import { MAX_FILE_NUM } from '../../constants/fileConstants';

const AfterDropzone = ({ setStep, handleContinue }) => {
  const { selectedFile } = useAppState();
  const dispatch = useAppDispatch();
  const [IconToRender, setIconToRender] = useState(() => IconImageFilled);
  const fileInputRef = useRef(null);
  const [files, setFiles] = useState([]);
  const [isImage, setIsImage] = useState(false);

  useEffect(() => {
    if (selectedFile && selectedFile.length > 0) {
      setFiles(Array.from(selectedFile));
      if (selectedFile[0]?.type?.startsWith('image/')) {
        setIsImage(true);
      }
    }
  }, [selectedFile]);

  useEffect(() => {
    if (files.length > 0 && files[0]?.type) {
      if (files[0].type === 'application/pdf') {
        setIconToRender(() => IconDocumentPdfFilled);
      } else if (files[0].type === 'text/csv') {
        setIconToRender(() => IconDocumentCsvFilled);
      } else {
        setIconToRender(() => IconImageFilled);
      }
    }
  }, [files]);

  const handleFileChange = event => {
    const selectedFiles = Array.from(event.target.files);
    if (selectedFiles.length === 0) return;
    const firstFileType = selectedFiles[0].type;
    let finalFiles = [];

    if (firstFileType.startsWith('image/')) {
      finalFiles = selectedFiles.filter(file => file.type.startsWith('image/')).slice(0, MAX_FILE_NUM);
      setIsImage(true);
    } else if (firstFileType === 'application/pdf') {
      finalFiles = selectedFiles.filter(file => file.type === 'application/pdf').slice(0, 1);
      setIsImage(false);
    } else if (firstFileType === 'text/csv') {
      finalFiles = selectedFiles.filter(file => file.type === 'text/csv').slice(0, 1);
      setIsImage(false);
    }

    if (finalFiles.length > 0) {
      setFiles(finalFiles);
      dispatch(setSelectedFile(finalFiles));
    }
  };

  return (
    <>
      <div className='flex max-height for-tool lg:pt-7 lg:px-7 radius-2xl lg:border lg:border-navy-100'>
        <div className="flex border border-blue-300 shrink-0 uploadsize-for radius-2xl items-center w-full justify-center" id="AfterDropzoneContainer">
          <div className="flex items-center justify-center flex-col py-36 ">
            <IconToRender className="w-18 h-18 color-blue-500 mb-6" />
            {files.map(fle => (
              <p className="md-4 color-gray-300 text-xl mb-4 font-medium px-10">{fle.name}</p>
            ))}
            <div className="flex w-full flex-row items-center justify-center">
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileChange}
                multiple={true}
                accept="application/pdf, image/png, image/jpeg, .csv"
              />
              <Button
                className="preview-button h-10"
                colorStyle="secondary"
                rounded
                onClick={() => fileInputRef.current.click()}
              >
                {t('Change File')}
              </Button>
              {files.length > 0 && files[0]?.type === 'application/pdf' && (
              <Button
                className="preview-button h-10 ml-2"
                rounded
                colorStyle="secondary"
                variant="outline"
                onClick={() => setStep(4)}
              >
                {t('Preview')}
              </Button>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className='flex flex-row max-width items-center justify-end w-full gap-4 mt-3'>
        <Button
          endIcon={IconChevronRight}
          onClick={() => {
            if (isImage) {
              setStep(3);
            } else {
              setStep(5);
              handleContinue();
            }
          }}
          colorStyle='primary'
          disabled={false}
          loader={false}
        >
          {t('Continue')}
        </Button>
      </div>
    </>
  );
};

AfterDropzone.propTypes = {
  setStep: PropTypes.func.isRequired,
  handleContinue: PropTypes.func.isRequired
};

export default AfterDropzone;
