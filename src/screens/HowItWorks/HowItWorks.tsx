import React, { FC } from 'react';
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
import { useTranslation } from 'react-i18next';

const HowItWorks: FC<UserProfileScreenProps<Pages.HOW_IT_WORKS>> = () => {
  const { layout, gutters, images } = useTheme();
  const { t } = useTranslation('profile');
  const HOW_IT_WORKS_LIST_MOCK = [
    {
      id: 1,
      illustration: images.HowItWorks.howItWorks_1,
      titleEn: 'Choose your desired entity',
      titleAr: 'اختر الكيان المطلوب',
      descriptionEn: `Select a wide range of schools and universities with a diverse educational systems`,
      descriptionAr:
        'اختار من بين مجموعة واسعة من المدارس والجامعات والحضانات ذات الأنظمة التعليمية المتنوعة.',
    },
    {
      id: 2,
      illustration: images.HowItWorks.howItWorks_2,
      titleEn: 'Follow the loan application steps',
      titleAr: 'اتبع خطوات طلب القرض',
      descriptionEn:
        'Complete the simple loan application on the app and provide all required documents.',
      descriptionAr:
        'أكمل طلب القرض البسيط على التطبيق وقم بتقديم جميع المستندات المطلوبة.',
    },
    {
      id: 3,
      illustration: images.HowItWorks.howItWorks_3,
      titleEn: 'Get feedback in minutes',
      titleAr: 'احصل على الرد من خلال التطبيق',
      descriptionEn:
        'Receive an initial response to your application and view all details through the app.',
      descriptionAr:
        'احصل على رد أولي على طلبك واعرض كافة التفاصيل عبر التطبيق.',
    },
    {
      id: 4,
      illustration: images.HowItWorks.howItWorks_4,
      titleEn: 'Visit a Lime branch and get loan',
      titleAr: 'قم بزيارة الفرع و أكمل إجراءات التمويل',
      descriptionEn:
        'Simply bring your National ID and original proof of school registration along with any other documents which you shared with us.  Loan is booked instantly and funds are transferred to the entity.',
      descriptionAr:
        'فقط قم بتقديم إثبات التسجيل في أقرب فرع، ونحن ندفع الرسوم الدراسية وأنت تبدأ في التثبيت على الفور!',
    },
  ];
  return (
    <SafeScreen title={t('how_it_works')} displayBackIcon>
      <ScrollView style={[layout.flex_1]}>
        <View
          style={[
            gutters.marginBottom_80,
            gutters.paddingHorizontal_18,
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
