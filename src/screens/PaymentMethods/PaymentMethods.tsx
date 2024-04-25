import React from 'react';
import { ScrollView, View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { IllustratedCardItem } from '@/components/organism';
import i18next from 'i18next/index';
import { Languages } from '@/enums/Languages';

const PaymentMethodsScreen =
  ({}: UserProfileScreenProps<Pages.PAYMENT_METHODS>) => {
    const { layout, gutters, images } = useTheme();
    const PAYMENT_METHODS_LIST_MOCK = [
      {
        id: 1,
        illustration: images.defaultImage,
        titleEn: 'Bank',
        titleAr: 'اختر الجهة التي ترغب بالتقديم عليها',
        descriptionEn: `Enter your card information to save on the app so you can pay easily and automatically each and every installment through the app if you wish`,
        descriptionAr:
          'اختيار مجموعة واسعة من المدارس والجامعات ذات الأنظمة التعليمية المتنوعة',
      },
      {
        id: 2,
        illustration: images.defaultImage,
        titleEn: 'Instapay',
        titleAr: 'اتبع الخطوات',
        descriptionEn:
          'Open Instapay App and easily pay any amount you wish to pay in seconds',
        descriptionAr:
          'املأ النموذج المطلوب وقم بتحميل جميع المستندات المطلوبة',
      },
      {
        id: 3,
        illustration: images.defaultImage,
        titleEn: 'Fawry',
        titleAr: 'احصل على الرد من خلال التطبيق',
        descriptionEn:
          'Choose educational entity through Fawry, pay, and your installment payment updates will reflect here in the App.',
        descriptionAr: 'تلقي الاستجابة الأولية وعرضها من خلال التطبيق',
      },
    ];
    return (
      <SafeScreen title={'How it works'} displayBackIcon>
        <ScrollView style={[layout.flex_1]}>
          <View style={[layout.colVCenter, gutters.marginBottom_80]}>
            {PAYMENT_METHODS_LIST_MOCK.map(item => (
              <IllustratedCardItem
                key={item.id}
                title={
                  i18next.language === Languages.AR
                    ? item.titleAr
                    : item.titleEn
                }
                description={
                  i18next.language === Languages.AR
                    ? item.descriptionAr
                    : item.descriptionEn
                }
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
