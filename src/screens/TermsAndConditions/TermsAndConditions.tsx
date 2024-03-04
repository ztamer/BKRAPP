import React, { useEffect, useState } from 'react';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { useDispatch, useSelector } from 'react-redux';
import { getTermsSelector } from '@/store/localStore/valifyStore/selectors';
import { fetchTermsAndConditions } from '@/store/localStore/valifyStore/action';
import { BaseText } from '@/components/atoms';
import { SafeScreen } from '@/components/template';
import { ScrollView, View } from 'react-native';
import i18next from 'i18next';
import { Languages } from '@/enums/Languages';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';

export type TermAndCondition = {
  id: number;
  name: string;
  description: {
    ar: string;
    en: string;
  };
  titles: {
    ar: string;
    en: string;
  };
};
const termsAndConditionsMock: TermAndCondition[] = [
  {
    id: 1,
    name: 'Term 1',
    description: {
      ar: 'وصف باللغة العربية للشروط والأحكام 1',
      en: 'By accessing or using FAB, you agree to comply with and be bound by these terms and conditions.',
    },
    titles: {
      ar: 'عنوان الشروط والأحكام 1',
      en: 'Title of Term and Condition 1',
    },
  },
  {
    id: 2,
    name: 'Term 2',
    description: {
      ar: 'وصف باللغة العربية للشروط والأحكام 2',
      en: 'FAB facilitates the application process for educational loans. Users are responsible for providing accurate information during the application process.',
    },
    titles: {
      ar: 'عنوان الشروط والأحكام 2',
      en: 'Title of Term and Condition 2',
    },
  },
];
const TermsAndConditionsScreen =
  ({}: UserProfileScreenProps<Pages.TERMS_CONDITIONS_SCREEN>) => {
    const { gutters } = useTheme();
    const dispatch = useDispatch();
    const terms = useSelector(getTermsSelector);
    const [termsAndConditions, setTermsAndConditions] = useState<
      TermAndCondition[]
    >(termsAndConditionsMock);
    useEffect(() => {
      if (terms) {
        setTermsAndConditions(terms as TermAndCondition[]);
      } else {
        void fetchTermsAndConditions(dispatch);
      }
    }, [terms]);
    return (
      <SafeScreen
        title={'Terms & conditions'}
        displayBackIcon
        displayFilterIcon>
        <ScrollView>
          <BaseText variant={TextVariant.M}>
            Welcome to FAB! Before you begin using our services, please take a
            moment to read through our terms and conditions.
          </BaseText>
          {termsAndConditions &&
            termsAndConditions.map(term => (
              <View
                key={term.id}
                style={[gutters.marginVertical_20, gutters.rowGap_10]}>
                <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                  {i18next.language === Languages.EN
                    ? term.titles.en
                    : term.titles.ar}
                </BaseText>
                <BaseText variant={TextVariant.M}>
                  {i18next.language === Languages.EN
                    ? term.description.en
                    : term.description.ar}
                </BaseText>
              </View>
            ))}
        </ScrollView>
      </SafeScreen>
    );
  };

export default TermsAndConditionsScreen;
