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
import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { Dim, moderateScale } from '@/helpers/dim';
import { CardIcon } from '@/components/atoms/Icons';
import { useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';

const PaymentMethodsScreen =
  ({}: UserProfileScreenProps<Pages.PAYMENT_METHODS>) => {
    const { layout, gutters, images, common } = useTheme();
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
    const isUserAuthenticated = useSelector(
      AuthModule.selectors.getIsLoggedInSelector,
    );
    return (
      <SafeScreen title={'Payment methods'} displayBackIcon>
        <ScrollView
          style={[layout.flex_1]}
          showsVerticalScrollIndicator={false}>
          <View style={[gutters.marginBottom_80]}>
            <View style={[gutters.paddingHorizontal_20]}>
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
                textVariant={TextVariant.H1}
                textAlign={'justify'}
              />
              {isUserAuthenticated && (
                <BaseButton
                  type={'darkPrimary'}
                  label={t('PaymentMethodScreen.Btn_Label')}
                  onPress={() => {
                    console.info('Pressed');
                  }}
                  leftIcon={<CardIcon size={moderateScale(20)} />}
                  width={layout.fullWidth}
                  style={[common.borderNone, gutters.marginBottom_30]}
                  labelStyle={[{ color: '#C3D72D' }]}
                  withShadow
                />
              )}
            </View>
            <View
              style={[
                common.dividerLarge,
                { width: Dim.getHorizontalDimension(400) },
              ]}
            />
            <View style={[gutters.paddingHorizontal_20]}>
              <BaseText
                variant={TextVariant.H2}
                style={[gutters.marginTop_20, gutters.marginBottom_20]}>
                {t('PaymentMethodScreen.Alternative_Method')}
              </BaseText>
              {PAYMENT_METHODS_LIST_MOCK.map(item => (
                <IllustratedCardItem
                  textVariant={TextVariant.M}
                  isHorizontal
                  imgWidth={Dim.getHorizontalDimension(70)}
                  imgHeight={Dim.getDimension(70)}
                  key={item.id}
                  title={item.title}
                  description={item.description}
                  withIllustration
                  illustrationPath={item.illustration}
                />
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeScreen>
    );
  };

export default PaymentMethodsScreen;
