import { View, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import { BaseButton, BaseText } from '@/components/atoms';
import DropDownSelectBox from '@/components/molecules/DropDownSelectBox';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import TextInput from '@/components/atoms/TextInput/TextInput';

const citiesList = [
  { value: 'city1', key: 'City 1' },
  { value: 'city2', key: 'City 2' },
];

const EditAddress = () => {
  const {
    layout,
    gutters,
    backgrounds,

    colors,
  } = useTheme();
  const [fullAddress, setFullAddress] = useState('');

  const handleSelectLevel = (val: string) => {
    console.log('val', val);
  };
  return (
    <View style={[{ width: '100%', padding: 15 }]}>
      <View style={[layout.col, gutters.rowGap_5]}>
        <BaseText variant={TextVariant.M}>Governorate</BaseText>
        <DropDownSelectBox
          boxStyles={{
            width: '100%',
          }}
          // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          setSelected={(val: any) => handleSelectLevel(val)}
          data={citiesList}
          save={'key'}
          placeholder={'Select...'}
          defaultOption={citiesList[0]}
          search={false}
          dropdownSelectedItemStyles={[
            backgrounds.primary,
            { color: colors.gray800 },
          ]}
          inputStyles={[styles.textStyle]}
          dropdownTextStyles={{ color: colors.gray800 }}
          maxWidth={moderateScale(168)}
        />
      </View>
      <View style={[layout.col, gutters.rowGap_5]}>
        <BaseText variant={TextVariant.M}>Area</BaseText>
        <DropDownSelectBox
          // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          setSelected={(val: any) => handleSelectLevel(val)}
          data={citiesList}
          save={'key'}
          boxStyles={{
            width: '100%',
          }}
          inputStyles={[styles.textStyle]}
          placeholder={'Select...'}
          defaultOption={citiesList[0]}
          search={false}
          maxWidth={moderateScale(168)}
          dropdownSelectedItemStyles={[
            backgrounds.primary,
            { color: colors.gray800 },
          ]}
          dropdownTextStyles={{ color: colors.gray800 }}
        />
        <BaseText variant={TextVariant.M}>Full address</BaseText>

        <TextInput
          value={fullAddress}
          isBottomSheet
          style={{
            backgroundColor: 'red',
            color: 'red',
          }}
          onChange={event => {
            const { text } = event.nativeEvent;
            console.log('TEXT_EVENT', text);
            setFullAddress(text);
          }}
        />
        <BaseButton
          label={'Update'}
          type={'darkPrimary'}
          width={'100%'}
          labelStyle={{
            color: colors.primaryLime,
          }}
          onPress={() => {}}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  textStyle: {
    fontWeight: '500',
    color: '#2C2C2C',
  },
});

export default EditAddress;
