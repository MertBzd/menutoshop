import { node, string } from 'prop-types';
import React, { memo } from 'react';
import { LIVE_PREVIEW_SIZE_MODES } from './preview';

const ActualSize = ({ children }) => {
  return (
    <div className='actualSize'>
      {children}
    </div>
  );
};

const FitHeight = ({ children }) => children;

const containerMapper = {
  [LIVE_PREVIEW_SIZE_MODES.ACTUAL_SIZE]: ActualSize,
  [LIVE_PREVIEW_SIZE_MODES.FIT_HEIGHT]: FitHeight
};

const PreviewPanelContainer = ({
  children,
  previewSizeMode
}) => {
  const Container = containerMapper[previewSizeMode];

  return (
    <Container>
      {children}
    </Container>
  );
};
export default memo(PreviewPanelContainer);

ActualSize.propTypes = {
  children: node.isRequired
};

FitHeight.propTypes = {
  children: node.isRequired
};

PreviewPanelContainer.propTypes = {
  children: node.isRequired,
  previewSizeMode: string
};
