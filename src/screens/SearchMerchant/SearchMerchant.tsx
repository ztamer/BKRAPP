import React from 'react';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { Text, View } from 'react-native';
import { SafeScreen } from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import { CommonActions } from '@react-navigation/native';
import { useTheme } from '@/theme';
import { useTranslation } from 'react-i18next';
import { BaseButton } from '@/components/atoms';

const SearchMerchant = ({
  navigation,
}: ApplicationScreenProps<Pages.SEARCH_SCREEN>) => {
  const { gutters, borders } = useTheme();
  const { t } = useTranslation(['loan']);
  const backToHome = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{ name: 'Home' }],
      }),
    );
  };

  return (
    <SafeScreen>
      <View>
        <Text>Search filed</Text>
      </View>
      <BaseButton
        onPress={backToHome}
        label={t('SimulatorScreen.Apply_BTN')}
        style={[
          gutters.marginVertical_40,
          borders.rounded_18,
          gutters.marginHorizontal_18,
        ]}
        width={moderateScale(320)}
        height={moderateScale(48)}
        type={'darkPrimary'}
        labelStyle={[{ color: '#C3D72D' }]}
      />
    </SafeScreen>
  );
};
export default SearchMerchant;
