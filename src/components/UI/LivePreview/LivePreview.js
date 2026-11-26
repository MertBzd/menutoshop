import React, { memo, useState } from 'react';
import '../../../styles/LivePreview/styles.scss';
import {
  bool, func, number, shape, string
} from 'prop-types';
import { t } from '@jotforminc/translation';
import { LIVE_PREVIEW_SIZE_MODES } from './preview';
import PreviewPanelBody from './PreviewPanelBody';

const LivePreview = ({
  // eslint-disable-next-line no-unused-vars
  headerProps = {
    title: t('Live Preview'),
    previewModeSelector: {
      visible: false,
      handleDeviceSelect: f => f,
      defaultValue: LIVE_PREVIEW_SIZE_MODES.FIT_HEIGHT
    },
    previewSizeSelector: {
      visible: false,
      handlePreviewSizeSelect: f => f
    },
    previewQrPopover: {
      visible: false,
      qrLinkWithUTM: '',
      light: false,
      ProductQRImage: f => f,
      handleClickQuickQR: f => f
    }
  },
  // eslint-disable-next-line no-unused-vars
  portalProps = {
    username: '',
    portalId: '',
    publicLink: ''
  },
  phoneProps = {
    lastInteractedPageID: '',
    selectedItemID: '',
    livePreviewStatus: '',
    updatedAt: '',
    isAppReady: true,
    scope: '',
    appURL: '',
    appHeaderBgColor: '',
    handlePhoneFrameLoad: f => f
  }
}) => {
  // eslint-disable-next-line no-unused-vars
  const [previewSizeMode, setPreviewSizeMode] = useState(LIVE_PREVIEW_SIZE_MODES.FIT_HEIGHT);
  return (
    <>
      <PreviewPanelBody
        phoneProps={phoneProps}
        previewSizeMode={previewSizeMode}
      />
    </>
  );
};

export default memo(LivePreview);

LivePreview.propTypes = {
  headerProps: shape({
    title: string,
    previewModeSelector: shape({
      visible: bool,
      handleDeviceSelect: func,
      defaultValue: string
    }),
    previewSizeSelector: shape({
      visible: bool,
      handlePreviewSizeSelect: func
    }),
    previewQrPopover: shape({
      visible: bool,
      ProductQRImage: func,
      qrLinkWithUTM: string,
      light: bool,
      handleClickQuickQR: func
    })
  }),
  portalProps: shape({
    username: string,
    portalId: string,
    publicLink: string
  }),
  phoneProps: shape({
    lastInteractedPageID: number,
    selectedItemID: number,
    livePreviewStatus: string,
    updatedAt: string,
    isAppReady: bool,
    scope: string,
    appURL: string,
    appHeaderBgColor: string,
    handlePhoneFrameLoad: func
  })
};
