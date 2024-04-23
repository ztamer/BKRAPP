import React, { useEffect, useState } from 'react';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { useDispatch, useSelector } from 'react-redux';
import { getTermsSelector } from '@/store/localStore/userIdentityStore/selectors';
import { getTermsAndConditionsAction } from '@/store/localStore/userIdentityStore/action';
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
const TermsAndConditionsScreen =
  ({}: UserProfileScreenProps<Pages.TERMS_CONDITIONS_SCREEN>) => {
    const { gutters } = useTheme();
    const dispatch = useDispatch();
    const terms = useSelector(getTermsSelector);
    const [termsAndConditions, setTermsAndConditions] =
      useState<TermAndCondition[]>();
    useEffect(() => {
      if (terms) {
        setTermsAndConditions(terms as TermAndCondition[]);
      } else {
        dispatch(getTermsAndConditionsAction());
      }
    }, [terms, dispatch, termsAndConditions]);
    return (
      <SafeScreen title={'Terms & conditions'} displayBackIcon>
        <ScrollView>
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
