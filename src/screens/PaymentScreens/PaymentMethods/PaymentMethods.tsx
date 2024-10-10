import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { CardIcon } from '@/components/atoms/Icons';
import { IllustratedCardItem } from '@/components/organism';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { Dim } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useTheme } from '@/theme';
import { UserProfileScreenProps } from '@/types/navigation';
import { AuthModule } from '@retail/rise-frontend-state-management';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';
import { useSelector } from 'react-redux';

const PaymentMethodsScreen = ({
  navigation,
}: UserProfileScreenProps<Pages.PAYMENT_METHODS>) => {
  const { layout, gutters, images, common } = useTheme();
  const { t } = useTranslation(['loan', 'payment']);
  const { isRTL } = useLanguageOrientation();
  const PAYMENT_METHODS_LIST_MOCK = [
    {
      id: 1,
      illustration: images.paymentMethodsScreen.instapay,
      title: t('payment:pay_with_instapay'),
      description: t('payment:select_payment_instapay'),
    },
    {
      id: 2,
      illustration: images.paymentMethodsScreen.fawry,
      title: t('payment:pay_with_fawry'),
      description: t('payment:visit_fawry_outlet'),
    },
  ];
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  return (
    <SafeScreen title={t('payment:title')} displayBackIcon>
      <ScrollView style={[layout.flex_1]} showsVerticalScrollIndicator={false}>
        <View style={[gutters.marginBottom_80]}>
          <View
            style={[gutters.paddingHorizontal_20, isRTL && layout.rowReverse]}>
            <IllustratedCardItem
              key={'payment'}
              title={t('payment:pay_wth_card')}
              description={t('payment:easily_connect_card')}
              withIllustration
              illustrationPath={images.paymentMethodsScreen.banner}
              withBadge
              imgHeight={200}
              badgeText={t('payment:quickest')}
              textVariant={TextVariant.H1}
              textAlign={isRTL ? 'right' : 'left'}
            />
            {isUserAuthenticated && (
              <BaseButton
                type={'darkPrimary'}
                label={t('payment:quickest')}
                onPress={() => {
                  navigation.navigate(Pages.SAVED_CARDS_SCREEN);
                }}
                leftIcon={<CardIcon />}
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
              {t('payment:alternative_payment_methods')}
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
