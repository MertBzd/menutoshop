import React, {
  useEffect, useMemo, useRef, useState
} from 'react';
import PropTypes from 'prop-types';
import cx from 'classnames';
import { Document, Page, pdfjs } from 'react-pdf';
import { Worker } from '@react-pdf-viewer/core';
import { fetchPDFJSWorker } from '@jotforminc/utils';
import { Button, Loader } from '@jotforminc/magnet';
import {
  IconChevronDown, IconChevronUp, IconTrashFilled, IconChevronRight
} from '@jotforminc/svg-icons';

import '@react-pdf-viewer/core/lib/styles/index.css';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import { t } from '@jotforminc/translation';
import { useAppDispatch } from '../../store/appContext';
import { setSelectedFile } from '../../store/appActions';

const Loading = () => (
  <div className='w-full flex items-center justify-center my-24'>
    <Loader
      size='large'
      className='action-loader min-w-12 min-h-12'
    />
  </div>
);

const PDFViewer = ({
  file,
  className = '',
  showRemoveFile = false,
  handleRemoveFile = f => f,
  // eslint-disable-next-line no-unused-vars
  customPageClass = '',
  chatPagination = false,
  withFileName = false,
  setStep,
  handleContinue
}) => {
  const [pageNumber, setPageNumber] = useState();
  const [currentPage, setCurrentPage] = useState(1);
  const [pdfJSWorkerURL, setPdfJSWorkerURL] = useState(null);
  // eslint-disable-next-line no-unused-vars
  const [localfile, setLocalFile] = useState(null);
  const [files, setFiles] = useState(file);
  const memoizedFile = useMemo(() => (URL.createObjectURL(files)), [files]);
  const dispatch = useAppDispatch();

  const inputRef = useRef();
  const viewerRef = useRef();
  const pageRef = useRef();
  const fileInputRef = useRef(null);
  const scrollToPage = page => {
    const offset = ((page - 1) * (pageRef.current.offsetHeight + 32));
    viewerRef.current.scrollTo({
      top: offset,
      behavior: 'smooth'
    });
  };

  const handleScroll = () => {
    const { scrollTop } = viewerRef.current;
    const pageHeight = pageRef.current ? pageRef.current.offsetHeight + 32 : 0;
    if (pageHeight === 0) return;
    const cp = Math.floor(scrollTop / pageHeight) + 1;

    setCurrentPage(cp);
  };

  useEffect(() => {
    const viewer = viewerRef.current;

    if (viewer) {
      viewer.addEventListener('scroll', handleScroll);
    }

    return () => {
      if (viewer) {
        viewer.removeEventListener('scroll', handleScroll);
      }
    };
  }, [pageNumber]);

  const handlePageInputChange = e => {
    const value = Number(e.target.value);
    if (value >= 1 && value <= pageNumber.length) {
      setCurrentPage(value);
      scrollToPage(value);
    }
    inputRef.current.select();
  };

  useEffect(() => {
    if (!pdfJSWorkerURL) {
      const workerURL = fetchPDFJSWorker(pdfjs, pdfjs.version);
      setPdfJSWorkerURL(workerURL);
    }
  }, []);

  const handleFileChange = event => {
    const selectedFiles = event.target.files;
    if (selectedFiles.length === 0) return;

    if (selectedFiles.length > 0) {
      setFiles(selectedFiles[0]);
      dispatch(setSelectedFile([selectedFiles[0]]));
    }
  };

  return (
    <>
      <div className='flex max-height for-tool lg:pt-7 lg:px-7 radius-2xl lg:border lg:border-navy-100'>
        <div className='uploadsize-for'>
          <div className='relative flex shrink-0 justify-center items-center bg-white border uploadsize-for border-blue-300 radius-2xl w-full overflow-hidden'>
            <div className='relative flex justify-center flex-col px-5 w-full h-full pb-5 mx-auto text-md lg:px-72'>
              {pageNumber && chatPagination && (
              <div className='mx-auto mt-4 mb-4 flex items-center justify-center gap-6 w-full'>
                <div className='flex items-center justify-center gap-1'>
                  <Button
                    size='small'
                    startIcon={IconChevronUp}
                    variant='ghost'
                    colorStyle='secondary'
                    disabled={pageNumber.length === 0}
                    onClick={() => {
                      if (currentPage > 1) {
                        setCurrentPage(currentPage - 1);
                        scrollToPage(currentPage - 1);
                      }
                    }}
                  />
                  <Button
                    size='small'
                    startIcon={IconChevronDown}
                    variant='ghost'
                    colorStyle='secondary'
                    disabled={pageNumber.length === 0}
                    onClick={() => {
                      if (currentPage < pageNumber.length) {
                        setCurrentPage(currentPage + 1);
                        scrollToPage(currentPage + 1);
                      }
                    }}
                  />
                </div>
                <div className='pdf-pagination-inputs flex items-center justify-center gap-2'>
                  <input
                    type='number'
                    value={currentPage}
                    onChange={handlePageInputChange}
                    ref={inputRef}
                    disabled={pageNumber.length === 0}
                    onFocus={() => inputRef.current.select()}
                    className='text-center h-8 w-10 px-1 text-sm line-height-xs radius border border-navy-100 bg-white'
                  />
                  <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    onChange={handleFileChange}
                    multiple={false}
                    accept="application/pdf"
                  />
                  <p className='color-navy-700 text-center text-sm line-height-sm'>{pageNumber.length}</p>
                </div>
              </div>
              )}
              {withFileName && (
              <p className='text-lg line-height-2xl w-full color-navy-300 font-medium  py-4 border-b border-navy-100'>{files?.name}</p>
              )}
              <div
                ref={viewerRef}
                className={cx('pdf-viewer-wrapper relative', className, { 'overflow-y-scroll hide-scrollbar page-viewer-pagination-height': chatPagination })}
              >
                {pdfJSWorkerURL
                  ? (
                    <Worker workerUrl={pdfJSWorkerURL}>
                      <Document
                        file={memoizedFile}
                        onLoadSuccess={({ numPages }) => setPageNumber(Array.from({ length: numPages }, (_, i) => i + 1))}
                        loading={<Loading />}
                      >
                        {pageNumber && pageNumber.map(page => (
                          <div
                            key={`page_${page}`}
                            ref={pageRef}
                            className={cx('overflow-hidden shadow-light-sm radius-lg my-4')}
                          >
                            <div className='-m-3'>
                              <Page
                                pageNumber={page}
                                renderMode='canvas'
                                renderAnnotationLayer={false}
                                renderTextLayer={false}
                              />
                            </div>
                          </div>
                        ))}
                      </Document>
                    </Worker>
                  ) : null}
                {showRemoveFile && pageNumber && (
                <div className='absolute bottom-10 left-1/2 transform -translate-x-1/2 w-full flex items-center justify-center z-9'>
                  <Button startIcon={IconTrashFilled} size='small' onClick={handleRemoveFile}>
                    {t('Select Another PDF')}
                  </Button>
                </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='flex flex-row  items-center justify-end w-full gap-4 mt-3'>
        <Button
          onClick={() => fileInputRef.current.click()}
          colorStyle='secondary'
          className={cx('')}
          disabled={false}
          loader={false}
        >
          {t('Change File')}
        </Button>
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

PDFViewer.propTypes = {
  file: PropTypes.object.isRequired,
  className: PropTypes.string,
  showRemoveFile: PropTypes.bool,
  handleRemoveFile: PropTypes.func,
  customPageClass: PropTypes.string,
  chatPagination: PropTypes.bool,
  withFileName: PropTypes.string,
  handleContinue: PropTypes.func,
  setStep: PropTypes.func
};

export default PDFViewer;
