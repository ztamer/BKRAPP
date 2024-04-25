import React from 'react';
import { View } from 'react-native';
import { BaseText, ImageVariant } from '@/components/atoms';
import { SafeScreen } from '@/components/template';
import { Languages } from '@/enums/Languages';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import i18next from 'i18next/index';
import { useTheme } from '@/theme';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { moderateScale } from '@/helpers/dim';
import { ScrollView } from 'react-native-gesture-handler';

const HowItWorks = ({}: UserProfileScreenProps<Pages.HOW_IT_WORKS>) => {
  const { layout, gutters, borders, images } = useTheme();
  const HOW_IT_WORKS_LIST_MOCK = [
    {
      id: 1,
      illustration: images.defaultIllustration,
      titleEn: 'Choose the entity you’d like to apply to ',
      titleAr: 'اختر الجهة التي ترغب بالتقديم عليها',
      descriptionEn: `Select a wide range of schools and universities with a diverse educational systems`,
      descriptionAr:
        'اختيار مجموعة واسعة من المدارس والجامعات ذات الأنظمة التعليمية المتنوعة',
    },
    {
      id: 2,
      illustration: images.defaultIllustration,
      titleEn: 'Follow the steps',
      titleAr: 'اتبع الخطوات',
      descriptionEn:
        'Fill the form required and upload all the required documents',
      descriptionAr: 'املأ النموذج المطلوب وقم بتحميل جميع المستندات المطلوبة',
    },
    {
      id: 3,
      illustration: images.defaultIllustration,
      titleEn: 'Get response through the app',
      titleAr: 'احصل على الرد من خلال التطبيق',
      descriptionEn: 'Receive primary response and view through the app',
      descriptionAr: 'تلقي الاستجابة الأولية وعرضها من خلال التطبيق',
    },
    {
      id: 4,
      illustration: images.defaultIllustration,
      titleEn: 'Visit branch, start installing',
      titleAr: 'قم بزيارة الفرع وابدأ بالتثبيت',
      descriptionEn:
        'Just submit the proof of registration at the nearest branch, we pay the tuition and you start installing right away!',
      descriptionAr:
        'فقط قم بتقديم إثبات التسجيل في أقرب فرع، ونحن ندفع الرسوم الدراسية وأنت تبدأ في التثبيت على الفور!',
    },
    {
      id: 5,
      illustration: images.defaultIllustration,
      titleEn: 'Choose the entity you’d like to apply to ',
      titleAr: 'اختر الجهة التي ترغب بالتقديم عليها',
      descriptionEn:
        'Just submit the proof of registration at the nearest branch, we pay the tuition and you start installing right away!',
      descriptionAr:
        'فقط قم بتقديم إثبات التسجيل في أقرب فرع، ونحن ندفع الرسوم الدراسية وأنت تبدأ في التثبيت على الفور!',
    },
  ];
  return (
    <SafeScreen title={'How it works'} displayBackIcon>
      <ScrollView style={[layout.flex_1]}>
        <View style={[layout.colVCenter, gutters.marginBottom_80]}>
          {HOW_IT_WORKS_LIST_MOCK.map((item, index) => (
            <View
              key={item.id}
              style={[
                gutters.marginHorizontal_5,
                gutters.rowGap_5,
                borders.rounded_8,
              ]}>
              <ImageVariant
                source={images.defaultImage}
                resizeMode={'cover'}
                style={[
                  layout.itemsCenter,
                  borders.rounded_20,
                  gutters.marginVertical_20,
                  { height: moderateScale(110), width: moderateScale(300) },
                ]}
              />
              <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                {index + 1} {'. '}{' '}
                {i18next.language === Languages.AR
                  ? item.titleAr
                  : item.titleEn}
              </BaseText>
              <BaseText variant={TextVariant.M}>
                {i18next.language === Languages.AR
                  ? item.descriptionAr
                  : item.descriptionEn}
              </BaseText>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeScreen>
  );
};

export default HowItWorks;
