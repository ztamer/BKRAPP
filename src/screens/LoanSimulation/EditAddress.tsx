import { View, StyleSheet } from 'react-native';
import React, { useEffect, useState } from 'react';
import { BaseButton, BaseText } from '@/components/atoms';
import DropDownSelectBox from '@/components/molecules/DropDownSelectBox';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import TextInput from '@/components/atoms/TextInput/TextInput';

const EditAddress = ({
  governorateList = [],
  defaultAddress,
  defaultGov,
  updateAddressData,
}: any) => {
  const {
    layout,
    gutters,
    backgrounds,

    colors,
  } = useTheme();
  const [fullAddress, setFullAddress] = useState('');
  const [policeStation, setPoliceStation] = useState('');
  const [governorate, setGovernorate] = useState('');

  useEffect(() => {
    if (defaultAddress) {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      setFullAddress(defaultAddress);
    }
  }, [defaultAddress]);

  const citiesList = governorateList?.values?.map((gov: any) => {
    return {
      key: gov?.key,
      value: gov?.value,
      areas: gov?.children?.content?.map((area: any) => {
        return {
          key: area?.key,
          value: area?.value,
        };
      }),
    };
  });

  const defaultGovValue = citiesList?.find(
    (gov: any) => gov?.value === defaultGov,
  );

  const selectedArea = citiesList?.find((city: any) => {
    if (governorate) {
      return city?.value === governorate;
    }
    if (defaultGov) {
      return city?.value === defaultGov;
    }
    return false;
  })?.areas;

  const handleSelectLevel = () => {
    const dataToSend = {
      form_governorate: governorate,
      form_address_on_id: fullAddress,
      form_updated_street: fullAddress,
      form_updated_police_station: policeStation,
      form_updated_governorate: governorate,
    };
    updateAddressData(dataToSend);
  };
  return (
    <View style={[{ width: '100%', padding: 15 }]}>
      <View style={[layout.col, gutters.rowGap_5, gutters.paddingBottom_20]}>
        <BaseText variant={TextVariant.M}>Governorate</BaseText>
        <DropDownSelectBox
          boxStyles={{
            width: '100%',
          }}
          // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          setSelected={(val: any) => setGovernorate(val)}
          data={citiesList}
          save={'key'}
          placeholder={'Select...'}
          defaultOption={defaultGovValue}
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
          setSelected={(val: any) => setPoliceStation(val)}
          data={selectedArea ?? []}
          save={'key'}
          boxStyles={{
            width: '100%',
          }}
          inputStyles={[styles.textStyle]}
          placeholder={'Select...'}
          search={false}
          maxWidth={moderateScale(168)}
          dropdownSelectedItemStyles={[
            backgrounds.primary,
            { color: 'colors.gray800' },
          ]}
          dropdownTextStyles={{ color: colors.gray800 }}
        />
        <BaseText style={[gutters.paddingTop_20]} variant={TextVariant.M}>
          Full address
        </BaseText>

        <TextInput
          value={fullAddress}
          isBottomSheet
          style={{
            backgroundColor: 'red',
            color: 'red',
          }}
          onChange={event => {
            const { text } = event.nativeEvent;
            setFullAddress(text);
          }}
        />
      </View>
      <View style={[gutters.paddingTop_20]}>
        <BaseButton
          label={'Update'}
          type={'darkPrimary'}
          width={'100%'}
          labelStyle={{
            color: colors.primaryLime,
          }}
          withShadow
          onPress={handleSelectLevel}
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
