import { BaseButton } from '@/components/atoms';
import {
  BaseText,
  TextVariant,
  TextWeight,
} from '@/components/atoms/BaseText/BaseText';
import { BackArrowIcon, NextArrowIcon } from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useTheme } from '@/theme';
import { FC } from 'react';
import { useTranslation } from 'react-i18next';
import { Image, ImageSourcePropType, StyleSheet, View } from 'react-native';

interface IScanConfirmProps {
  onPress: () => void;
}

const IMAGE_SIZE = 72;

const ScanSection = ({
  imageNid,
  title,
  descritpion,
}: {
  imageNid: ImageSourcePropType;
  title: string;
  descritpion: string;
}) => {
  const { t } = useTranslation(['scanner', 'common']);
  const { layout, gutters, fonts } = useTheme();

  return (
    <View style={[layout.row, gutters.columnGap_10]}>
      <View style={styles.logoContainer}>
        <Image
          source={imageNid}
          style={[styles.logo, title === t('confirm.nid.title') && styles.nid]}
        />
      </View>
      <View style={{ flexShrink: 1, width: '100%' }}>
        <BaseText variant={TextVariant.XM} weight={TextWeight.Bold}>
          {title}
        </BaseText>
        <BaseText style={[fonts.size_15]}>{descritpion}</BaseText>
      </View>
    </View>
  );
};

const ScanConfirm: FC<IScanConfirmProps> = ({ onPress }) => {
  const { t } = useTranslation(['scanner', 'common']);
  const { gutters, layout, images, fonts, backgrounds } = useTheme();
  const { isRTL } = useLanguageOrientation();

  const scanSections = [
    {
      imageNid: images.scan.nid,
      title: t('confirm.nid.title'),
      descritpion: t('confirm.nid.text'),
    },
    {
      imageNid: images.scan.wellLit,
      title: t('confirm.lit.title'),
      descritpion: t('confirm.lit.text'),
    },
  ];

  return (
    <View
      style={[
        gutters.rowGap_32,
        gutters.marginHorizontal_20,
        { marginBottom: moderateScale(10) },
      ]}>
      <View style={[gutters.rowGap_20]}>
        {scanSections.map((section, index) => (
          <ScanSection key={index} {...section} />
        ))}
      </View>

      <BaseButton
        label={t('common:proceed')}
        onPress={onPress}
        style={[
          layout.fullWidth,
          layout.center,
          backgrounds.primary,
          gutters.marginTop_12,
        ]}
        labelStyle={[fonts.size_18, { color: '#C3D72D' }]}
        withShadow
        leftIcon={
          isRTL && (
            <BackArrowIcon
              width={moderateScale(20)}
              height={moderateScale(20)}
              color={'#C3D72D'}
            />
          )
        }
        rightIcon={
          !isRTL && (
            <NextArrowIcon
              width={moderateScale(16)}
              height={moderateScale(16)}
              color={'#C3D72D'}
            />
          )
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingTop: moderateScale(10),
  },
  firstSection: {},
  logoContainer: {
    height: moderateScale(IMAGE_SIZE),
    width: moderateScale(IMAGE_SIZE),
    backgroundColor: '#E3DAD6',
    justifyContent: 'flex-end',
    borderRadius: moderateScale(12),
  },
  logo: {
    height: moderateScale(IMAGE_SIZE),
    width: moderateScale(IMAGE_SIZE),
    resizeMode: 'contain',
  },
  nid: {
    height: moderateScale(IMAGE_SIZE - 10),
    width: moderateScale(IMAGE_SIZE - 10),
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
