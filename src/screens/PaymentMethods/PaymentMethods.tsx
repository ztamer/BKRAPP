import React from 'react';
import { ScrollView, View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { IllustratedCardItem } from '@/components/organism';
import i18next from 'i18next/index';
import { Languages } from '@/enums/Languages';
import { useTranslation } from 'react-i18next';
import { CardIcon } from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';

const PaymentMethodsScreen =
  ({}: UserProfileScreenProps<Pages.PAYMENT_METHODS>) => {
    const { layout, gutters, images, borders, common } = useTheme();
    const { t } = useTranslation(['loan']);
    const PAYMENT_METHODS_LIST_MOCK = [
      {
        id: 1,
        illustration: images.paymentMethodsScreen.instapay,
        title: 'Pay with Instapay',
        description: `Select a payment to Lime on the Instapay app and pay your due installment amount within seconds.`,
      },
      {
        id: 2,
        illustration: images.paymentMethodsScreen.fawry,
        title: 'Pay with Fawry',
        description:
          'Visit any Fawry outlet and make a payment to Lime using your loan account number.',
      },
    ];
    return (
      <SafeScreen title={'Payment methods'} displayBackIcon>
        <ScrollView
          style={[layout.flex_1]}
          showsVerticalScrollIndicator={false}>
          <View style={[gutters.marginBottom_80, gutters.paddingHorizontal_14]}>
            <IllustratedCardItem
              key={'payment'}
              title={
                i18next.language === Languages.AR
                  ? t('PaymentMethodScreen.Method')
                  : t('PaymentMethodScreen.Method')
              }
              description={
                i18next.language === Languages.AR
                  ? t('PaymentMethodScreen.Method_Descrip')
                  : t('PaymentMethodScreen.Method_Descrip')
              }
              withIllustration
              illustrationPath={images.paymentMethodsScreen.banner}
              withBadge
              imgHeight={200}
              badgeText={'Quickest'}
            />
            <View style={[layout.center]}>
              <BaseButton
                type={'darkPrimary'}
                style={[
                  borders.rounded_50,
                  gutters.marginHorizontal_10,
                  gutters.marginTop_20,
                ]}
                onPress={() => {}}
                label={t('PaymentMethodScreen.Btn_Label')}
                width={moderateScale(320)}
                height={moderateScale(55)}
                labelStyle={[{ color: '#C3D72D' }]}
                withShadow
                leftIcon={
                  <CardIcon
                    width={moderateScale(18)}
                    height={moderateScale(18)}
                  />
                }
              />
            </View>
            <View
              style={[
                common.dividerLarge,
                layout.center,
                layout.itemsCenter,
                layout.fullWidth,
                gutters.paddingTop_24,
              ]}
            />
            <BaseText variant={TextVariant.H2} style={[gutters.marginTop_20]}>
              {t('PaymentMethodScreen.Alternative_Method')}
            </BaseText>
            {PAYMENT_METHODS_LIST_MOCK.map(item => (
              <IllustratedCardItem
                textVariant={TextVariant.M}
                isHorizontal
                imgWidth={70}
                imgHeight={70}
                key={item.id}
                title={item.title}
                description={item.description}
                withIllustration
                illustrationPath={item.illustration}
              />
            ))}
          </View>
        </ScrollView>
      </SafeScreen>
    );
  };

export default PaymentMethodsScreen;
