import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { CloseIcon } from '@/components/atoms/Icons';
import { Dim, moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View } from 'react-native';

const partners = {
  INSTAPAY: {
    title: 'make_payment.partners.instapay',
    description: 'make_payment.partners.instapay_description',
    image: 'instapayLarger',
  },
  FAWRY: {
    title: 'make_payment.partners.fawry',
    description: 'make_payment.partners.fawry_description',
    image: 'fawryLarger',
  },
};

const PartnerSection = ({ type }: { type: keyof typeof partners }) => {
  const { layout, common, backgrounds, images, borders, gutters } = useTheme();
  const { t } = useTranslation(['loan']);
  return (
    <View style={[layout.row, layout.fullWidth, gutters.columnGap_10]}>
      <View
        style={[
          { width: moderateScale(100), height: moderateScale(70) },
          layout.itemsCenter,
          layout.justifyCenter,
          backgrounds.light,
          common.shadowPrimary,
          borders.rounded_12,
          gutters.padding_10,
        ]}>
        <ImageVariant
          resizeMode={'contain'}
          style={[layout.fullWidth, layout.fullHeight]}
          source={
            images.paymentMethodsScreen[
              partners[type]?.image as keyof typeof images.paymentMethodsScreen
            ]
          }
        />
      </View>
      <View style={[layout.fullWidth, layout.flex_1]}>
        <BaseText variant={TextVariant.H3}>
          {t(partners[type]?.title, '')}
        </BaseText>
        <BaseText variant={TextVariant.M}>
          {t(partners[type]?.description, '')}
        </BaseText>
      </View>
    </View>
  );
};

const PartnersModal = ({ onClose }: { onClose: () => void }) => {
  const { layout, gutters } = useTheme();
  const { t } = useTranslation(['loan']);
  return (
    <View
      style={[
        layout.fullWidth,
        gutters.padding_20,
        gutters.paddingHorizontal_24,
        gutters.rowGap_20,
      ]}>
      <View style={[layout.rowHCenter, layout.justifyBetween]}>
        <BaseText variant={TextVariant.H1}>
          {t('make_payment.pay_with_our_partners')}
        </BaseText>
        <TouchableOpacity onPress={onClose}>
          <CloseIcon
            width={Dim.getDimension(20)}
            height={Dim.getDimension(20)}
          />
        </TouchableOpacity>
      </View>
      <View style={[gutters.rowGap_10]}>
        <PartnerSection type={'INSTAPAY'} />
        <PartnerSection type={'FAWRY'} />
      </View>
    </View>
  );
};

export default PartnersModal;
