import React from 'react';
import { View } from 'react-native';
import { SafeScreen } from '@/components/template';
import { Languages } from '@/enums/Languages';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import i18next from 'i18next/index';
import { useTheme } from '@/theme';
import { ScrollView } from 'react-native-gesture-handler';
import { IllustratedCardItemCustom } from '@/components/organism';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';

const HowItWorks = ({}: UserProfileScreenProps<Pages.HOW_IT_WORKS>) => {
  const { layout, gutters, images } = useTheme();
  const HOW_IT_WORKS_LIST_MOCK = [
    {
      id: 1,
      illustration: images.howItWorksdefaultImage,
      titleEn: 'Choose your desired entity ',
      titleAr: 'اختر الجهة التي ترغب بالتقديم عليها',
      descriptionEn: `Select a wide range of schools and universities with a diverse educational systems`,
      descriptionAr:
        'اختيار مجموعة واسعة من المدارس والجامعات ذات الأنظمة التعليمية المتنوعة',
    },
    {
      id: 2,
      illustration: images.howItWorksdefaultImage,
      titleEn: 'Follow the steps',
      titleAr: 'اتبع الخطوات',
      descriptionEn:
        'Fill the form required and upload all the required documents',
      descriptionAr: 'املأ النموذج المطلوب وقم بتحميل جميع المستندات المطلوبة',
    },
    {
      id: 3,
      illustration: images.howItWorksdefaultImage,
      titleEn: 'Get response through the app',
      titleAr: 'احصل على الرد من خلال التطبيق',
      descriptionEn: 'Receive primary response and view through the app',
      descriptionAr: 'تلقي الاستجابة الأولية وعرضها من خلال التطبيق',
    },
    {
      id: 4,
      illustration: images.howItWorksdefaultImage,
      titleEn: 'Visit branch, start installing',
      titleAr: 'قم بزيارة الفرع وابدأ بالتثبيت',
      descriptionEn:
        'Just submit the proof of registration at the nearest branch, we pay the tuition and you start installing right away!',
      descriptionAr:
        'فقط قم بتقديم إثبات التسجيل في أقرب فرع، ونحن ندفع الرسوم الدراسية وأنت تبدأ في التثبيت على الفور!',
    },
    {
      id: 5,
      illustration: images.howItWorksdefaultImage,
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
        <View
          style={[
            gutters.marginBottom_80,
            gutters.paddingHorizontal_20,
            gutters.paddingTop_15,
          ]}>
          {HOW_IT_WORKS_LIST_MOCK.map((item, index) => (
            <IllustratedCardItemCustom
              imgHeight={200}
              key={item.id}
              title={
                i18next.language === Languages.AR ? item.titleAr : item.titleEn
              }
              description={
                i18next.language === Languages.AR
                  ? item.descriptionAr
                  : item.descriptionEn
              }
              showNumbering
              withIllustration
              illustrationPath={item.illustration}
              index={index}
              textVariant={TextVariant.L}
            />
          ))}
        </View>
      </ScrollView>
    </SafeScreen>
  );
};

export default HowItWorks;
