import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import {
  IconPlusCircleFilled, IconTrashFilled, IconChevronRight, IconGridDotsVertical, IconExclamationCircleFilled, IconFolderFileFilled
} from '@jotforminc/svg-icons';
import { Button } from '@jotforminc/magnet';
import Dropzone from 'react-dropzone';
import { t, translationRenderer } from '@jotforminc/translation';
import isEmpty from 'lodash/isEmpty';
import { useAppDispatch } from '../../store/appContext';
import {
  setSelectedFile
} from '../../store/appActions';
import {
  MAX_FILE_SIZE, MAX_FILE_NUM
} from '../../constants/fileConstants';
import { humanizeFileSize } from '../../utils';

const ViewImages = ({
  files, setStep, handleContinue
}) => {
  const dispatch = useAppDispatch();
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [file, setFile] = useState(files);
  const [errors, setErrors] = useState([]);
  const [fileSize, setFileSize] = useState(0);

  useEffect(() => {
    let localsize = 0;
    file.forEach(filet => { localsize += filet.size; });
    setFileSize(localsize);
  }, [file]);

  const handleUploadFiles = acceptedFiles => {
    let totalSize = fileSize;
    acceptedFiles.forEach(filet => {
      totalSize += filet.size;
    });
    if (totalSize > MAX_FILE_SIZE) {
      setErrors(prevErrors => [...prevErrors, {
        type: 'UploadError',
        msg: translationRenderer('Maximum allowed file size of [1[{fileSize}]] exceeded.')({
          renderer1: () => humanizeFileSize(MAX_FILE_SIZE)
        })
      }]);
    } else if ((file.length + acceptedFiles.length) > MAX_FILE_NUM) {
      setErrors(prevErrors => [...prevErrors, {
        type: 'UploadError',
        msg: translationRenderer('More than [1[{fileNum}]] image file cannot be uploaded.')({
          renderer1: () => (MAX_FILE_NUM)
        })
      }]);
    } else {
      setFile(prevFiles => {
        const updatedFiles = [...prevFiles, ...acceptedFiles];
        dispatch(setSelectedFile(updatedFiles));
        setErrors([]);
        return updatedFiles;
      });
    }
  };

  const handleMouseEnter = index => setHoveredIndex(index);
  const handleMouseLeave = () => setHoveredIndex(null);

  const handleDelete = index => {
    setFile(prevFiles => {
      const updatedFiles = prevFiles.filter((_, i) => i !== index);
      dispatch(setSelectedFile(updatedFiles));
      return updatedFiles;
    });
  };

  const handleName = name => {
    if (window.screen.width < 479) {
      if (name.length > 12) {
        return `${name.slice(0, 8)}..${name.slice(-4)}`;
      }
      return name;
    }
    if (name.length > 15) {
      return `${name.slice(0, 11)}..${name.slice(-4)}`;
    }
    return name;
  };

  console.log(errors);
  return (
    <>
      <div className='flex justify-center max-height for-tool lg:pt-7 lg:px-7 radius-2xl lg:border lg:border-navy-100'>
        <div className="flex flex-col border border-blue-300 radius-2xl shrink-0 w-full h-full uploadsize-for justify-start px-10 py-4 relative" id="ViewFileContainer">
          <p className="color-navy-300 text-lg font-medium line-height-2xl mb-5">Add Image:</p>
          <div className="grid cols-1 justify-center items-center w-full
                        sm:flex sm:flex-row items-center justify-center sm:items-center sm:justify-start sm:flex-wrap gap-6 overflow-y-scroll"
          >
            {file.map((filet, index) => (
              <>
                <div
                  key={filet.name}
                  className="relative flex justify-center items-center bg-white h-18 w-full radius group md:w-36 md:h-56 sm:bg-transparent"
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                >
                  <div className='w-full flex items-center custom-shadow-box-viewimage p-3 align-center sm:flex-col sm:h-50'>
                    <IconGridDotsVertical className='w-8 h-8 sm:hidden' />
                    <div className="w-14 h-12 items-start radius-medium sm:h-48 sm:w-36">
                      <img src={URL.createObjectURL(filet)} className="w-12 ml-1 h-14 object-cover sm:w-36 sm:h-48" alt={`file-${index}`} />
                    </div>
                    <p className="text-sm font-circular text-center line-height-2xl font-medium color-navy-300 tracking-sm">{handleName(filet.name)}</p>
                    <Button
                      variant='outline'
                      colorStyle="error"
                      size="small"
                      className='absolute top-5 right-2 text-white p-1 rounded-full cursor-pointer transition-opacity duration-300 sm:hidden'
                      startIcon={IconTrashFilled}
                      onClick={() => handleDelete(index)}
                    />
                  </div>
                  {file.length > 1 && hoveredIndex === index && (
                  <Button
                    colorStyle="error"
                    size="small"
                    className='absolute top-1 right-2 text-white p-1 rounded-full cursor-pointer transition-opacity duration-300 sm:right-1'
                    startIcon={IconTrashFilled}
                    onClick={() => handleDelete(index)}
                  />
                  )}
                </div>
                <div className={`color-navy-300 flex flex-col items-center justify-center md:h-36 ${(index + 1) % 5 === 0 ? 'lg:hidden' : ''}`}>
                  <IconPlusCircleFilled className="w-8 h-8" />
                </div>
              </>
            ))}
            <Dropzone
              onDrop={handleUploadFiles}
              maxFiles={1}
              accept={{
                'image/png': ['.png'],
                'image/jpeg': ['.jpg', '.jpeg']
              }}
            >
              {({ getRootProps, getInputProps }) => (
                <div className='flex flex-col justify-center items-center w-full md:items-start justify-start sm:w-32'>
                  <div {...getRootProps()} className="relative w-full h-20 sm:w-36 sm:h-48 for-border radius group cursor-pointer duration-300 hover:bg-navy-50">
                    <div className="color-navy-300 flex flex-col items-center justify-center mt-3 lg:mt-16">
                      <IconFolderFileFilled className="w-8 h-8" />
                      <p className="text-sm line-height-sm color-navy-300 break-word text-center">Add another file</p>
                      <input {...getInputProps()} />
                    </div>
                  </div>
                </div>
              )}
            </Dropzone>
          </div>
        </div>
      </div>
      {!isEmpty(errors) && (
        <div className='absolute -bottom-12 bg-red-400 color-white flex h-8 flex-row items-center justify-center pl-2 pr-6 py-1 radius'>
          <IconExclamationCircleFilled className='w-6 h-6 mr-2' />
          <span>
            {errors[0].msg}
          </span>
        </div>
      )}
      <div className='flex flex-row  items-center justify-end w-full gap-4 mt-3'>
        <Button
          endIcon={IconChevronRight}
          onClick={() => { setStep(5); handleContinue(); }}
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
ViewImages.propTypes = {
  files: PropTypes.array.isRequired,
  setStep: PropTypes.func.isRequired,
  handleContinue: PropTypes.func.isRequired
};

export default ViewImages;
