import React, { useEffect, useRef, useState } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@/theme';
import { BuisnessProcessWrapper } from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { ApplicationScreenProps } from '@/types/navigation';
import { TextInputField } from '@/components/atoms';
import { Pages } from '@/enums/Pages';
import { CURRENCY } from '@/enums/Currencies';
import { toNumber } from 'lodash';
import { TextInput } from 'react-native-gesture-handler';
import ImageVariant from '../../components/atoms/ImageVariant/ImageVariant';

const LoanValidationScreen = ({
  navigation,
  route,
}: ApplicationScreenProps<Pages.LOAN_VALIDATION_SCREEN>) => {
  const { fonts, layout, gutters, images } = useTheme();
  const [requestedAmount, setRequestedAmount] = useState<number>(
    toNumber('300.000'),
  );
  const handleButtonPress = () => {
    navigation.navigate(Pages.HOME_SCREEN);
  };
  const ref = useRef<TextInput>(null);
  const reqAmount: string = route.params?.requestedAmount || '300.000';

  useEffect(() => {
    if (reqAmount) {
      setRequestedAmount(toNumber(reqAmount));
    }
  }, [reqAmount]);

  return (
    <BuisnessProcessWrapper showLanguageButton={false}>
      <View style={[layout.colVCenter, layout.fullWidth]}>
        <ImageVariant
          source={images.simulator.congrats}
          style={layout.itemsCenter}
        />
        <Text style={[fonts.size_32, fonts.bold, fonts.dark]}>Congrats!</Text>
        <View style={[gutters.marginVertical_40, gutters.rowGap_32]}>
          <View>
            <Text
              style={[
                fonts.dark,
                fonts.size_18,
                fonts.bold,
                fonts.textLeft,
                gutters.marginVertical_16,
              ]}>
              Your Loan Request is Approved
            </Text>
            <TextInputField
              ref={ref}
              keyboardType={'numeric'}
              value={`${requestedAmount.toString()} ${CURRENCY.EGP}`}
            />
          </View>
        </View>
      </View>
      <BaseButton
        onPress={handleButtonPress}
        label={'Done'}
        style={[gutters.marginVertical_80]}
        width={moderateScale(150)}
        height={moderateScale(48)}
      />
    </BuisnessProcessWrapper>
  );
};
export default LoanValidationScreen;
