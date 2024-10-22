import React from 'react';
import { useTheme } from '@/theme';
import RequestDetailsItem from './components/RequestDetailsItem';
import { useTranslation } from 'react-i18next';
import AccordionWithButton from '@/components/organism/AccordionWithButton';
import { View } from 'react-native';

export default function RequestDetailsAccordion() {
  const { gutters, layout } = useTheme();
  const { t } = useTranslation('process');

  return (
    <AccordionWithButton
      label={t('LIME_BRANCH.REQUEST_DETAILS')}
      defaultOpen
      customStyles={[gutters.paddingVertical_30, gutters.paddingHorizontal_20]}>
      <View style={[gutters.marginVertical_16, layout.fullWidth]}>
        <RequestDetailsItem />
      </View>
    </AccordionWithButton>
  );
}
