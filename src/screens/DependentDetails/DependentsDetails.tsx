import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@/theme';
import { BusinessProcessWrapper } from '@/components/template';
import { ApplicationScreenProps } from '@/types/navigation';
import { TextInputField } from '@/components/atoms';
import { Pages } from '@/enums/Pages';
import { useTranslation } from 'react-i18next';

const DependentDetails =
  ({}: ApplicationScreenProps<Pages.DEPENDENT_DETAILS_SCREEN>) => {
    const { fonts, layout, gutters } = useTheme();
    const { t } = useTranslation(['scanner', 'common']);
    const [dependents, setDependents] = useState<string>('');
    const handleDependents = (val: string) => {
      setDependents(val);
    };
    return (
      <BusinessProcessWrapper showLanguageButton={false}>
        <View style={[layout.colVCenter, layout.fullWidth]}>
          <View style={gutters.marginVertical_20}>
            <Text
              style={[
                fonts.size_24,
                fonts.bold,
                fonts.textLeft,
                fonts.textSecondary,
              ]}>
              {t('AdditionalInformation.dependentsTitle')}
            </Text>
            <Text style={fonts.dark}>
              {t('AdditionalInformation.dependentsSubTitle1')}
            </Text>
            <Text style={fonts.dark}>
              {t('AdditionalInformation.dependentsSubTitle2')}
            </Text>
          </View>

          <View style={[layout.fullWidth, gutters.marginVertical_12]}>
            <TextInputField
              onChangeText={handleDependents}
              placeholder={t('AdditionalInformation.dependentsTitle')}
              value={dependents}
            />
          </View>
        </View>
      </BusinessProcessWrapper>
    );
  };
export default DependentDetails;
