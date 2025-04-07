import { StyleSheet } from 'react-native';
import { rgba } from 'polished';
import { Dim, moderateScale } from '@/helpers/dim';

const common = () => {
  return {
    ...StyleSheet.create({
      bgGray: {
        backgroundColor: '#2D36480D',
      },
      roundTopBorder: {
        borderTopLeftRadius: 8,
        borderTopRightRadius: 8,
      },
      shadowPrimary: {
        shadowColor: '#35385A',
        shadowOffset: {
          width: 0,
          height: 3,
        },
        shadowOpacity: 0.2,
        shadowRadius: 4.5,
        elevation: 3,
      },
      shadowSecondary: {
        shadowColor: 'rgba(0, 55, 135,0.3)',
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 1,
        shadowRadius: 4,
        elevation: 10,
      },
      backgroundWhite: {
        backgroundColor: 'white',
      },
      backgroundDisabledBlue: {
        backgroundColor: rgba('#00468C', 0.5),
      },
      backgroundTertiaryReset10: {
        backgroundColor: rgba('#00468C', 0.1),
      },
      border5: {
        borderRadius: moderateScale(5),
      },
      border10: {
        borderRadius: moderateScale(10),
      },
      border12: {
        borderRadius: moderateScale(12),
      },
      border20: {
        borderRadius: moderateScale(20),
      },
      halfOpacity: {
        opacity: 0.5,
      },
      dotStyle: {
        width: 100,
        height: 50,
        borderRadius: 0,
        marginRight: 2,
        marginLeft: 2,
      },
      bulletStyle: {
        width: 4,
        height: 4,
        borderRadius: 2,
        marginTop: 8,
        marginLeft: 8,
      },
      borderNone: {
        borderWidth: 0,
      },
      borderOne: {
        borderWidth: 1,
      },
      roundedInputContainer: {
        borderRadius: Dim.getDimension(8),
      },
      roundedBox20: {
        borderRadius: moderateScale(20),
      },
      roundTopBox20: {
        borderTopLeftRadius: moderateScale(20),
        borderTopRightRadius: moderateScale(20),
      },
      roundTopBox40: {
        borderTopLeftRadius: moderateScale(40),
        borderTopRightRadius: moderateScale(40),
      },
      toggleContainer: {
        width: 48,
        height: 30,
        borderRadius: 15,
        padding: 2,
      },
      toggleCircle: {
        width: 25,
        height: 25,
        borderRadius: 12.5,
      },
      iconWrapper: {
        height: moderateScale(45),
        width: moderateScale(45),
      },
      iconWrapperSmall: {
        height: moderateScale(36),
        width: moderateScale(36),
      },
      borderError: {
        borderColor: 'red',
      },
      width90: {
        width: '80%',
      },
      borderPrimary: {
        borderColor: '#006A73',
      },
      borderSecondary: {
        borderColor: '#0D4261',
        borderWidth: 2,
      },
      borderSecondaryReset: {
        borderColor: '#CCCCCC',
      },
      borderGray: {
        borderColor: rgba('#0D4261', 0.2),
      },
      textInputContainer: {
        borderWidth: 1,
        borderColor: '#DFE5F1',
        backgroundColor: '#F4F4F4',
        minHeight: Dim.getDimension(38),
      },
      divider: {
        borderBottomWidth: 1,
        borderBottomColor: '#DEEBED',
        width: moderateScale(330),
      },
      dividerLarge: {
        borderBottomWidth: 4,
        borderBottomColor: '#DEEBED',
        width: moderateScale(330),
      },
      bullet: {
        width: 4,
        height: 4,
        borderRadius: 4,
        backgroundColor: '#0D4261',
      },
    }),
  };
};
export default common;
