import { TouchableOpacity, View } from 'react-native';
import { BaseButton, BaseText } from '@/components/atoms';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import TextInput from '@/components/atoms/TextInput/TextInput';
import { Formik } from 'formik';
import * as Yup from 'yup';
import { CloseIcon, DropDownArrowIcon } from '@/components/atoms/Icons';
import { Spacer } from '@/components/molecules';
import { BottomSheetContainer } from '@/components/template';
import { useMemo, useRef, useState } from 'react';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import SelectMerchantLevel from '@/screens/MerchantDetails/MerchantDetailsComponents/SelectMerchantLevel';
import { useTranslation } from 'react-i18next';

interface SelectProps {
  label: string;
  placeholder: string;
  error?: string;
  optionList: {
    key: number;
    value: string;
  }[];
  defaultValue?: string;
  onChange: (value: string | undefined) => void;
}
const SelectComponent = ({
  label,
  placeholder,
  error,
  optionList,
  defaultValue,
  onChange,
}: SelectProps) => {
  const { t } = useTranslation();
  const { layout, gutters, common } = useTheme();
  const selectBottomSheetRef = useRef<BottomSheetModalMethods>(null);
  const [selectedValue, setSelectedValue] = useState<string | undefined>(
    defaultValue,
  );
  const options = useMemo(() => optionList, [optionList?.length]);
  return (
    <View style={[layout.col]}>
      <View style={layout.row}>
        <BaseText
          variant={TextVariant.XM}
          color={'gray500'}
          weight={TextWeight.Regular}>
          {label}
        </BaseText>
      </View>
      <Spacer height={moderateScale(10)} />
      <TouchableOpacity
        onPress={() => {
          selectBottomSheetRef?.current?.present();
        }}
        style={[
          layout.row,
          layout.center,
          layout.justifyBetween,
          gutters.paddingHorizontal_16,
          {
            borderWidth: 1,
            borderColor: '#8ABABF',
            borderRadius: 12,
            height: moderateScale(56),
          },
        ]}>
        <BaseText
          weight={TextWeight.SemiBold}
          variant={TextVariant.M}
          numberOfLines={1}
          ellipsizeMode={'tail'}
          style={[{ flex: 0.9 }, layout.fullWidth]}>
          {t(selectedValue) ?? placeholder}
        </BaseText>

        <DropDownArrowIcon width={16} height={16} style={{ flex: 0.1 }} />
      </TouchableOpacity>
      {error && (
        <BaseText variant={TextVariant.S} color={'error'}>
          {error}
        </BaseText>
      )}
      <BottomSheetContainer
        name={'select'}
        ref={selectBottomSheetRef}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={() => selectBottomSheetRef?.current?.close()}
        snapPoints={['50%']}>
        <View
          style={[
            gutters.paddingHorizontal_20,
            gutters.paddingTop_20,
            layout.row,
            layout.justifyBetween,
          ]}>
          <BaseText
            weight={TextWeight.Bold}
            textAlign={'left'}
            style={[{ fontSize: moderateScale(24) }]}>
            {label}
          </BaseText>
          <View style={[{ alignSelf: 'center' }]}>
            <CloseIcon
              height={moderateScale(20)}
              width={moderateScale(20)}
              onPress={() => selectBottomSheetRef?.current?.close()}
              style={[layout.center]}
            />
          </View>
        </View>
        <BottomSheetScrollView style={[common.roundTopBox20, layout.flex_1]}>
          <SelectMerchantLevel
            defaultValue={selectedValue}
            onChange={v => {
              onChange(v);
              setSelectedValue(v);
              setTimeout(() => {
                selectBottomSheetRef?.current?.close();
              }, 1000);
            }}
            options={options ?? []}
          />
        </BottomSheetScrollView>
      </BottomSheetContainer>
    </View>
  );
};
export type EditAddressProps = {
  governorateList?: any;
  defaultGov?: string;
  updateAddressData?: any;
};
const EditAddress = ({
  governorateList = [],
  defaultGov,
  updateAddressData,
}: EditAddressProps) => {
  const { t } = useTranslation(['common']);
  const { layout, gutters, colors } = useTheme();
  const citiesList = useMemo(
    () =>
      governorateList?.values?.map((gov: any) => {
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
      }),
    [governorateList?.values.length],
  );

  const defaultGovValue = useMemo(
    () => citiesList?.find((gov: any) => gov?.value === defaultGov),
    [citiesList?.length],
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
    <View style={[layout.fullWidth, layout.fullHeight]}>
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
          <View
            style={[
              layout.flex_1,
              gutters.marginHorizontal_20,
              gutters.rowGap_20,
            ]}>
            <SelectComponent
              label={t('edit_address.governorate')}
              placeholder={t('edit_address.default_select_placeholder')}
              defaultValue={defaultGovValue}
              optionList={citiesList}
              onChange={(val: any) => {
                setFieldValue('governorate', val);
              }}
              error={
                touched.governorate && errors.governorate
                  ? errors.governorate
                  : undefined
              }
            />
            <SelectComponent
              label={t('edit_address.area')}
              placeholder={t('edit_address.default_select_placeholder')}
              optionList={
                citiesList?.find(
                  (city: any) =>
                    city?.value === values.governorate ||
                    city?.value === defaultGov,
                )?.areas
              }
              onChange={(val?: string) => {
                setFieldValue('policeStation', val);
              }}
              error={
                touched.policeStation && errors.policeStation
                  ? errors.policeStation
                  : undefined
              }
            />

            <View style={[layout.col, gutters.rowGap_5]}>
              <View style={layout.row}>
                <BaseText
                  variant={TextVariant.XM}
                  color={'gray500'}
                  weight={TextWeight.Regular}>
                  {t('edit_address.full_address')}
                </BaseText>
              </View>
              <TextInput
                value={values.street}
                isBottomSheet
                customStyle={{
                  textContainer: {
                    borderColor: '#8ABABF',
                    borderRadius: 12,
                  },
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

            <BaseButton
              label={t('edit_address.update')}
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
        )}
      </Formik>
    </View>
  );
};

export default EditAddress;
