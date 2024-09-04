import { BaseButton } from '@/components/atoms';
import { NextArrowIcon } from '@/components/atoms/Icons';
import { Dim, moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, StyleSheet, Text, View } from 'react-native';

interface IScanConfirmProps {
  onPress: () => void;
}

const ScanConfirm: FC<IScanConfirmProps> = ({ onPress }) => {
  const { t } = useTranslation(['scanner', 'common']);
  const { gutters, layout, images, fonts, backgrounds } = useTheme();

  return (
    <View
      style={[
        layout.justifyBetween,
        layout.fullWidth,
        gutters.paddingHorizontal_10,
        styles.container,
      ]}>
      <View style={[styles.firstSection]}>
        <View style={[layout.height70, layout.row, layout.justifyBetween]}>
          <View style={styles.logoContainer}>
            <Image source={images.scan.nid} style={[styles.logo, styles.nid]} />
          </View>
          <View style={[gutters.marginHorizontal_10, layout.width80]}>
            <Text style={[fonts.bold, fonts.size_16]}>
              {t('confirm.nid.title')}
            </Text>
            <Text style={[fonts.size_16, styles.text]}>
              {t('confirm.nid.text')}
            </Text>
          </View>
        </View>

        <View style={[layout.row, layout.justifyBetween]}>
          <View style={styles.logoContainer}>
            <Image source={images.scan.wellLit} style={styles.logo} />
          </View>
          <View style={[gutters.marginHorizontal_10, layout.width80]}>
            <Text style={[fonts.bold, fonts.size_16]}>
              {t('confirm.lit.title')}
            </Text>
            <Text style={[fonts.size_16, styles.text]}>
              {t('confirm.lit.text')}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <BaseButton
          label={t('common:proceed')}
          onPress={onPress}
          style={[gutters.marginBottom_80, layout.center, backgrounds.primary]}
          labelStyle={[fonts.size_18, { color: '#C3D72D' }]}
          width={Dim.getFullWidth() * 0.8}
          height={moderateScale(56)}
          withShadow
          rightIcon={
            <NextArrowIcon
              width={moderateScale(16)}
              height={moderateScale(16)}
            />
          }
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%',
    paddingBottom: '50%',
    paddingTop: moderateScale(10),
  },
  firstSection: {
    height: '50%',
  },
  logoContainer: {
    height: moderateScale(72),
    width: moderateScale(72),
    backgroundColor: '#E3DAD6',
    justifyContent: 'center',
    borderRadius: moderateScale(12),
  },
  logo: {
    height: moderateScale(72),
    width: moderateScale(72),
    resizeMode: 'contain',
  },
  nid: {
    height: moderateScale(62),
    width: moderateScale(62),
  },
  buttonContainer: {
    height: '25%',
    alignItems: 'center',
  },
  text: {
    color: '#565656',
  },
});

export default ScanConfirm;
