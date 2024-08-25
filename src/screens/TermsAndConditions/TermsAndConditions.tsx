import React, { useEffect, useState } from 'react';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { useDispatch, useSelector } from 'react-redux';
import { getTermsSelector } from '@/store/localStore/userIdentityStore/selectors';
import { getTermsAndConditionsAction } from '@/store/localStore/userIdentityStore/action';
import i18next from 'i18next/index';
import { SafeScreen } from '@/components/template';
import { ScrollView, View } from 'react-native';
import { Languages } from '@/enums/Languages';
import { IllustratedCardItem } from '@/components/organism';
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
        <ScrollView showsVerticalScrollIndicator={false}>
          <View
            style={[gutters.paddingHorizontal_15, gutters.marginBottom_100]}>
            {termsAndConditions &&
              termsAndConditions.map((term, index) => (
                <IllustratedCardItem
                  key={term.id}
                  title={
                    i18next.language === Languages.AR
                      ? term.titles.ar
                      : term.titles.en
                  }
                  description={
                    i18next.language === Languages.AR
                      ? term.description.ar
                      : term.description.en
                  }
                  showNumbering
                  index={index}
                  viewContainerStyle={gutters.marginBottom_14}
                />
              ))}
          </View>
        </ScrollView>
      </SafeScreen>
    );
  };

export default TermsAndConditionsScreen;
