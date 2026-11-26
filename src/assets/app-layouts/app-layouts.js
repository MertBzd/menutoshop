import Default from './Default.png';
import AllShrinked from './AllShrinked.png';
import AllShNoLoon from './AllShrNoLoon.png';
import LeftAligned from './LeftAligned.png';
import NoLoon from './NoLoon.png';
import Plain from './Plain.png';
import RightAligned from './RightAligned.png';
import ShowAll from './ShowAll.png';

const LAYOUTS = {
  DEFAULT: {
    value: 'DEFAULT',
    itemProps: {},
    portalProps: {
      appHeaderTextAlignment: 'center',
      showAppHeader: 'Yes'
    }
  },
  ALL_SHRINKED: {
    value: 'ALL_SHRINKED',
    portalProps: {
      appHeaderTextAlignment: 'center',
      showAppHeader: 'Yes'
    },
    itemProps: { shrink: 'Yes' }
  },
  ALL_SHRINKED_NO_ICON: {
    value: 'ALL_SHRINKED_NO_ICON',
    portalProps: { },
    itemProps: {
      showItemIcon: 'No',
      shrink: 'Yes',
      embeddedForm: 'No'
    }
  },
  NO_ICON: {
    value: 'NO_ICON',
    portalProps: {
      appHeaderTextAlignment: 'center',
      showAppHeader: 'Yes'
    }
  },
  PLAIN: {
    value: 'PLAIN',
    portalProps: {
      showAppHeader: 'No',
      appHeaderTextAlignment: 'center'
    },
    itemProps: {
      showItemIcon: 'No'
    }
  },
  LEFT_ALIGNED: {
    value: 'LEFT_ALIGNED',
    portalProps: {
      appHeaderTextAlignment: 'left',
      showAppHeader: 'Yes'
    },
    itemProps: { itemTextAlignment: 'left' }
  },
  RIGHT_ALIGNED: {
    value: 'RIGHT_ALIGNED',
    portalProps: {
      appHeaderTextAlignment: 'right',
      showAppHeader: 'Yes'
    },
    itemProps: { itemTextAlignment: 'right' }
  },
  SHOW_ALL_FORMS: {
    value: 'SHOW_ALL_FORMS',
    portalProps: {
      appHeaderTextAlignment: 'center',
      showAppHeader: 'Yes'
    },
    itemProps: { embeddedForm: 'Yes', shrink: 'No' }
  }
};

const Layouts = [
  {
    id: '1', label: 'Default', icon: Default, value: 'DEFAULT'
  },
  {
    id: '2', label: 'All Shrinked', icon: AllShrinked, value: 'ALL_SHRINKED'
  },
  {
    id: '3', label: 'All Shrinked No Icon', icon: AllShNoLoon, value: 'ALL_SHRINKED_NO_ICON'
  },
  {
    id: '4', label: 'Left Aligned', icon: LeftAligned, value: 'LEFT_ALIGNED'
  },
  {
    id: '5', label: 'No Icon', icon: NoLoon, value: 'NO_ICON'
  },
  {
    id: '6', label: 'Plain', icon: Plain, value: 'PLAIN'
  },
  {
    id: '7', label: 'Right Aligned', icon: RightAligned, value: 'RIGHT_ALIGNED'
  },
  {
    id: '8', label: 'Show All Forms', icon: ShowAll, value: 'SHOW_ALL_FORMS'
  }
];

const getLayoutProps = layoutValue => LAYOUTS[layoutValue] || {};

export { Layouts, getLayoutProps };
