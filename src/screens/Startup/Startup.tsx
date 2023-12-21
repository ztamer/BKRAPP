import { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import { useTheme } from '@/theme';
import { Brand } from '@/components/molecules';

import type { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';

function Startup({ navigation }: ApplicationScreenProps) {
  const { layout, gutters, fonts, common } = useTheme();
  const { t } = useTranslation(['startup']);

  const { isSuccess, isFetching, isError } = useQuery({
    queryKey: ['startup'],
    queryFn: () => {
      return Promise.resolve(true);
    },
  });

  useEffect(() => {
    navigation.reset({
      index: 0,
      routes: [{ name: Pages.STARTUP_SCREEN }],
    });
  }, [isSuccess]);

  return (
    <View
      style={[
        layout.col,
        layout.itemsCenter,
        layout.justifyCenter,
        common.backgroundWhite,
      ]}>
      <Brand mode={'repeat'} height={30} width={30} />
      {isFetching && (
        <ActivityIndicator size={'large'} style={[gutters.marginVertical_24]} />
      )}
      {isError && (
        <Text style={[fonts.size_16, fonts.red500]}>{t('startup:error')}</Text>
      )}
    </View>
  );
}

export default Startup;
