/* eslint-disable no-unused-vars */
import {
  bool, number, object, shape, string
} from 'prop-types';
import React, {
  useCallback, useEffect, useRef, useState
} from 'react';
import { useDebounce } from '@jotforminc/hooks';
import { APP_PREVIEW_STATES, DESTINATION_TYPES } from './preview';
import PhoneStatusBar from './PhoneStatusBar';
import PublicAppLoading from './PublicAppLoading';

const Phone = ({
  itemRef = null,
  orientation = 'portrait',
  phoneProps
}) => {
  const [reloadIframe, setReloadIframe] = useState(true);
  const iframeRef = useRef(null);

  useEffect(() => {
    if (phoneProps?.livePreviewStatus === APP_PREVIEW_STATES.LOADING) {
      setReloadIframe(!reloadIframe);
    }
  }, [phoneProps?.livePreviewStatus]);

  const sendMessage = action => {
    const iframe = iframeRef.current;
    if (iframe && iframe.contentWindow) {
      iframe.contentWindow.postMessage({
        action
      }, '*');
    }
  };

  const debouncedPostMessage = useDebounce(sendMessage, 100);
  const debouncedUpdateCallback = useDebounce(sendMessage, 1000);

  useEffect(() => {
    sendMessage({
      name: 'UPDATE_APP'
    });
    debouncedUpdateCallback({
      name: 'UPDATE_APP'
    });
  }, [phoneProps?.updatedAt]);

  useEffect(() => {
    if (phoneProps?.lastInteractedPageID) {
      sendMessage({
        name: 'NAVIGATE_TO_PAGE',
        payload: {
          destinationType: DESTINATION_TYPES.PAGE,
          pageID: phoneProps?.lastInteractedPageID
        }
      });
    }
  }, [phoneProps?.lastInteractedPageID]);

  useEffect(() => {
    if (phoneProps?.selectedItemID === 'contactInformationItem') {
      debouncedPostMessage({
        name: 'NAVIGATE_TO_PAGE',
        payload: {
          destinationType: DESTINATION_TYPES.SPECIAL_PAGE,
          pageID: 'checkout'
        }
      });
    } else {
      debouncedPostMessage({
        name: 'SELECT_ITEM',
        payload: {
          itemID: phoneProps?.selectedItemID
        }
      });
    }
  }, [phoneProps?.selectedItemID]);

  const handleOnLoad = useCallback(() => {
    phoneProps.handlePhoneFrameLoad();
  }, []);

  return (
    <div
      ref={itemRef}
      className={`preview-device-outer mobilePhone ${orientation}`}
      {...(phoneProps?.appHeaderBgColor !== '#DFDFFF' && { style: { '--device-outer-color': phoneProps?.appHeaderBgColor } })}
    >
      <div className="preview-device-inner">
        <div className="preview-device-content">
          <div className="preview-device--safe-area-top">
            <PhoneStatusBar />
          </div>
          <iframe
            key={reloadIframe}
            ref={iframeRef}
            src={phoneProps?.appURL}
            title="App Preview"
            onLoad={handleOnLoad}
          />
          <div className="preview-device--safe-area-bottom">
            <svg
              width="425"
              height="21"
              viewBox="0 0 425 21"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect
                width="139"
                height="5"
                rx="2.5"
                transform="matrix(-1 0 0 1 281 8)"
                fill="black"
              />
            </svg>
          </div>
          { /* phoneProps?.livePreviewStatus !== APP_PREVIEW_STATES.READY && (
            <div className="device-loader">
              <PublicAppLoading />
            </div>
          ) */}
        </div>
      </div>
    </div>
  );
};

export default Phone;

Phone.propTypes = {
  itemRef: object,
  orientation: string,
  phoneProps: shape({
    lastInteractedPageID: number,
    selectedItemID: number,
    livePreviewStatus: string,
    updatedAt: string,
    isAppReady: bool,
    appURL: string,
    appHeaderBgColor: string
  })
};
