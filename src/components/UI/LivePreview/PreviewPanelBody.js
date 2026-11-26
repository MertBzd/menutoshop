import React, { memo, useEffect, useRef } from 'react';
import {
  bool, number, shape, string
} from 'prop-types';
import throttle from 'lodash/throttle';
import PreviewPanelContainer from './PreviewPanelContainer';
import { LIVE_PREVIEW_SIZE_MODES } from './preview';
import Phone from './Phone';

const PreviewPanelBody = ({
  previewSizeMode,
  phoneProps
}) => {
  const bodyRef = useRef(null);
  const phoneRef = useRef(null);
  const horizontalSpacing = 48;
  const verticalSpacing = 32;

  const updateScale = () => {
    const previewPanel = document.querySelector('.preview-panel');

    if (!bodyRef?.current || !phoneRef?.current) {
      return false;
    }
    const { offsetHeight: phoneHeight, offsetWidth: phoneWidth } = phoneRef.current;
    const { offsetHeight: bodyHeight, offsetWidth: bodyWidth } = bodyRef.current;

    let newScale = Math.min(bodyWidth / phoneWidth, (bodyHeight - verticalSpacing) / phoneHeight);

    newScale = Math.max(Math.min(newScale, 1), 0.75);

    previewPanel.classList.toggle('maximum-scale', newScale <= 0.75);
    phoneRef.current.style.transform = `scale(${newScale})`;
    const scaledPhoneWidth = phoneWidth * newScale;
    const previewPanelWrapper = document.querySelector('.preview-panel');

    if (previewPanelWrapper) {
      previewPanelWrapper.style.width = `${scaledPhoneWidth + horizontalSpacing}px`;
    }
  };

  const throttledUpdateScale = throttle(updateScale, 150);

  useEffect(() => {
    if (previewSizeMode === LIVE_PREVIEW_SIZE_MODES.ACTUAL_SIZE) {
      const previewPanel = document.querySelector('.preview-panel');
      previewPanel.style.width = 'auto';

      return () => { };
    }

    const observerCallback = entries => {
      window.requestAnimationFrame(() => {
        if (!Array.isArray(entries) || !entries.length) {
          return;
        }
        throttledUpdateScale();
      });
    };

    // eslint-disable-next-line no-undef
    const resizeObserver = new ResizeObserver(observerCallback);

    if (bodyRef?.current) {
      resizeObserver.observe(bodyRef.current);
    }

    return () => {
      return bodyRef.current ? resizeObserver.unobserve(bodyRef.current) : resizeObserver.disconnect();
    };
  }, [previewSizeMode]);

  return (
    <PreviewPanelContainer previewSizeMode={previewSizeMode}>
      <div className='preview-panel maximum-scale'>
        <div ref={bodyRef} className='preview-panel-body'>
          <Phone itemRef={phoneRef} phoneProps={phoneProps} />
        </div>
      </div>
    </PreviewPanelContainer>
  );
};

export default memo(PreviewPanelBody);

PreviewPanelBody.propTypes = {
  previewSizeMode: string,
  phoneProps: shape({
    lastInteractedPageID: number,
    selectedItemID: number,
    livePreviewStatus: string,
    updatedAt: string,
    isAppReady: bool,
    scope: string,
    appURL: string,
    appHeaderBgColor: string
  })
};
