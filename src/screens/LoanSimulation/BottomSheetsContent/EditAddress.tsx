import { View, StyleSheet } from 'react-native';
import { BaseButton, BaseText } from '@/components/atoms';
import DropDownSelectBox from '@/components/molecules/DropDownSelectBox';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import TextInput from '@/components/atoms/TextInput/TextInput';
import { Formik } from 'formik';
import * as Yup from 'yup';

const EditAddress = ({
  governorateList = [],
  defaultGov,
  updateAddressData,
}: any) => {
  const { layout, gutters, backgrounds, colors } = useTheme();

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

  const validationSchema = Yup.object().shape({
    governorate: Yup.string().required('Governorate is required'),
    policeStation: Yup.string().required('Area is required'),
    street: Yup.string().required('Street address is required'),
  });

  const handleSubmitForm = (values: {
    governorate: string;
    policeStation: string;
    street: string;
  }) => {
    const { governorate, policeStation, street } = values;
    const dataToSend = {
      form_address_on_id: `${governorate} ${policeStation} ${street}`,
      ...(street ? { form_updated_street: street } : {}),
      ...(policeStation ? { form_updated_police_station: policeStation } : {}),
      ...(governorate ? { form_updated_governorate: governorate } : {}),
    };

    updateAddressData(dataToSend);
  };

  return (
    <Formik
      initialValues={{ governorate: '', policeStation: '', street: '' }}
      validationSchema={validationSchema}
      onSubmit={handleSubmitForm}>
      {({
        handleBlur,
        handleSubmit,
        setFieldValue,
        values,
        errors,
        touched,
        isValid,
        dirty,
      }) => (
        <View style={[{ width: '100%', padding: 15 }]}>
          <View style={[layout.col, gutters.paddingBottom_20]}>
            <View style={layout.row}>
              <BaseText variant={TextVariant.M}>Governorate</BaseText>
              <BaseText variant={TextVariant.M} color={'error'}>
                *
              </BaseText>
            </View>
            <DropDownSelectBox
              boxStyles={{
                width: '100%',
              }}
              setSelected={(val: any) => {
                setFieldValue('governorate', val);
              }}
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
            {touched.governorate && errors.governorate && (
              <BaseText variant={TextVariant.S} color={'error'}>
                {errors.governorate}
              </BaseText>
            )}
          </View>

          <View style={[layout.col, gutters.rowGap_5]}>
            <View style={layout.row}>
              <BaseText variant={TextVariant.M}>Area</BaseText>
              <BaseText variant={TextVariant.M} color={'error'}>
                *
              </BaseText>
            </View>
            <DropDownSelectBox
              setSelected={(val: any) => {
                setFieldValue('policeStation', val);
              }}
              data={
                citiesList?.find(
                  (city: any) =>
                    city?.value === values.governorate ||
                    city?.value === defaultGov,
                )?.areas ?? []
              }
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
            {touched.policeStation && errors.policeStation && (
              <BaseText variant={TextVariant.S} color={'error'}>
                {errors.policeStation}
              </BaseText>
            )}
          </View>

          <View style={[layout.col, gutters.rowGap_5, gutters.marginTop_20]}>
            <View style={layout.row}>
              <BaseText variant={TextVariant.M}>Full address</BaseText>
              <BaseText variant={TextVariant.M} color={'error'}>
                *
              </BaseText>
            </View>
            <TextInput
              value={values.street}
              isBottomSheet
              style={{
                backgroundColor: 'red',
                color: 'red',
              }}
              onChange={event => {
                const { text } = event.nativeEvent;
                setFieldValue('street', text);
              }}
              onBlur={handleBlur('street')}
            />
            {touched.street && errors.street && (
              <BaseText variant={TextVariant.S} color={'error'}>
                {errors.street}
              </BaseText>
            )}
          </View>

          <View style={[gutters.paddingTop_20]}>
            <BaseButton
              label={'Update'}
              type={'darkPrimary'}
              disabled={!dirty || !isValid}
              width={'100%'}
              labelStyle={{
                color: colors.primaryLime,
              }}
              withShadow
              onPress={handleSubmit}
            />
          </View>
        </View>
      )}
    </Formik>
  );
};

const styles = StyleSheet.create({
  textStyle: {
    fontWeight: '500',
    color: '#2C2C2C',
  },
});

export default EditAddress;
