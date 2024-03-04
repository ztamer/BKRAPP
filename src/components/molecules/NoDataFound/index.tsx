import React from 'react';
import { View, Text } from 'react-native';
import { useTranslation } from 'react-i18next';

interface IndexProps {
  message: string;
}

const Index = ({ message }: IndexProps) => {
  const { t } = useTranslation(['common']);

  return (
    <View>
      <Text>{message ?? t('NO_DATA_FOUND', { ns: 'common' })}</Text>
    </View>
  );
};

export default Index;
