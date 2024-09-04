import { TransformsStyle } from 'react-native';

export default {
  col: {
    flexDirection: 'column',
  },
  colReverse: {
    flexDirection: 'column-reverse',
  },
  colCenter: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  colVCenter: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  colHCenter: {
    flexDirection: 'column',
    justifyContent: 'center',
  },
  wrap: {
    flexWrap: 'wrap',
  },
  row: {
    flexDirection: 'row',
  },
  rowReverse: {
    flexDirection: 'row-reverse',
  },
  itemsCenter: {
    alignItems: 'center',
  },
  rowHCenter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  itemsStart: {
    alignItems: 'flex-start',
  },
  itemsStretch: {
    alignItems: 'stretch',
  },
  itemsEnd: {
    alignItems: 'flex-end',
  },
  justifyCenter: {
    justifyContent: 'center',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  justifyAround: {
    justifyContent: 'space-around',
  },
  justifyBetween: {
    justifyContent: 'space-between',
  },
  justifyEnd: {
    justifyContent: 'flex-end',
  },
  justifyStart: {
    justifyContent: 'flex-start',
  },
  /* Sizes Layouts */
  flex_1: {
    flex: 1,
  },
  halfWidth: {
    width: '50%',
  },
  halfHeight: {
    height: '50%',
  },
  width95: {
    width: '95%',
  },
  height95: {
    height: '95%',
  },
  width90: {
    width: '90%',
  },
  height90: {
    height: '90%',
  },
  width80: {
    width: '80%',
  },
  height80: {
    height: '80%',
  },
  width75: {
    width: '75%',
  },
  width70: {
    width: '70%',
  },
  height70: {
    height: '70%',
  },
  width60: {
    width: '60%',
  },
  height60: {
    height: '60%',
  },
  width20: {
    width: '20%',
  },
  height20: {
    height: '20%',
  },
  width40: {
    width: '40%',
  },
  width45: {
    width: '45%',
  },
  height40: {
    height: '40%',
  },
  marginAuto: {
    margin: 'auto',
  },
  fullWidth: {
    width: '100%',
  },
  fullHeight: {
    height: '100%',
  },
  shrink: {
    flexShrink: 1,
  },
  /* Operation Layout */
  mirror: {
    transform: [{ scaleX: -1 }] as TransformsStyle,
  },
  rotate90: {
    transform: [{ rotate: '90deg' }] as TransformsStyle,
  },
  rotate180: {
    transform: [{ rotate: '180deg' }] as TransformsStyle,
  },
  rotate90Inverse: {
    transform: [{ rotate: '-90deg' }] as TransformsStyle,
  },
  rotate45: {
    transform: [{ rotate: '45deg' }] as TransformsStyle,
  },
  rotate45Inverse: {
    transform: [{ rotate: '-45deg' }] as TransformsStyle,
  },
  /* Positions */
  relative: {
    position: 'relative',
  },
  absolute: {
    position: 'absolute',
  },
  crop: {
    overflow: 'hidden',
  },
  flow: {
    overflow: 'visible',
  },
  hide: {
    display: 'none',
  },
  top0: {
    top: 0,
  },
  bottom0: {
    bottom: 0,
  },
  left0: {
    left: 0,
  },
  right0: {
    right: 0,
  },
  z1: {
    zIndex: 1,
  },
  z10: {
    zIndex: 10,
  },
  selfStretch: {
    alignSelf: 'stretch',
  },
  selfCenter: {
    alignSelf: 'center',
  },
  selfStart: {
    alignSelf: 'flex-start',
  },
  selfEnd: {
    alignSelf: 'flex-end',
  },
} as const;
