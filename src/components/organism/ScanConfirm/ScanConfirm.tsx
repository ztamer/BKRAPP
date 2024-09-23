import { BaseButton } from '@/components/atoms';
import { BaseText, TextVariant } from '@/components/atoms/BaseText/BaseText';
import { NextArrowIcon } from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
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
    <View style={[layout.flex_1, { marginBottom: moderateScale(10) }]}>
      <View
        style={{
          flex: 3,
          gap: moderateScale(20),
          marginBottom: moderateScale(10),
        }}>
        <View
          style={[
            layout.row,
            layout.flex_1,
            layout.justifyBetween,
            layout.rowHCenter,
          ]}>
          <View style={styles.logoContainer}>
            <Image source={images.scan.nid} style={[styles.logo, styles.nid]} />
          </View>
          <View style={[gutters.marginHorizontal_10, layout.width80]}>
            <BaseText variant={TextVariant.XM}>
              {t('confirm.nid.title')}
            </BaseText>
            <BaseText style={[fonts.size_16, styles.text]}>
              {t('confirm.nid.text')}
            </BaseText>
          </View>
        </View>

        <View
          style={[
            layout.row,
            layout.flex_1,
            layout.justifyBetween,
            layout.rowHCenter,
          ]}>
          <View style={styles.logoContainer}>
            <Image source={images.scan.wellLit} style={styles.logo} />
          </View>
          <View style={[gutters.marginHorizontal_10, layout.width80]}>
            <Text
              style={[
                fonts.bold,
                {
                  fontSize: moderateScale(16),
                },
              ]}>
              {t('confirm.lit.title')}
            </Text>
            <Text
              style={[
                {
                  fontSize: moderateScale(16),
                },
                styles.text,
              ]}>
              {t('confirm.lit.text')}
            </Text>
          </View>
        </View>
      </View>

      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'flex-end',
          width: '100%',
        }}>
        <BaseButton
          label={t('common:proceed')}
          onPress={onPress}
          style={[layout.fullWidth, layout.center, backgrounds.primary]}
          labelStyle={[fonts.size_18, { color: '#C3D72D' }]}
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
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  text: {
    color: '#565656',
  },
});

export default ScanConfirm;
