/* eslint-disable react/prop-types */
import { TouchableOpacity, View } from 'react-native';
import { BaseButton, BaseText } from '@/components/atoms';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
// import TextInput from '@/components/atoms/TextInput/TextInput';
import { Formik, useFormikContext } from 'formik';
import * as Yup from 'yup';
import {
  CloseIcon,
  DropDownArrowIcon,
  InfoIcon,
} from '@/components/atoms/Icons';
import { Spacer } from '@/components/molecules';
import { BottomSheetContainer } from '@/components/template';
import {
  FC,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import SelectMerchantLevel from '@/screens/MerchantDetails/MerchantDetailsComponents/SelectMerchantLevel';
import { useTranslation } from 'react-i18next';
import useTimeout from '@/hooks/useTimeout';
import { isRTL } from '@/helpers/utils';
import FormikTextInput from '@/components/atoms/TextInput/FormikTextInput';

interface SelectProps {
  name: string;
  label: string;
  placeholder: string;
  optionList: {
    key: number;
    value: string;
  }[];
  defaultValue?: string;
  onChange: (value: string | undefined) => void;
  closeTimeout?: number;
}

//TODO: move to components
const SelectComponent: FC<SelectProps> = memo(
  ({
    name,
    label,
    placeholder,
    optionList,
    defaultValue,
    onChange,
    closeTimeout = 1500,
  }) => {
    const setTimeout = useTimeout();
    const { t } = useTranslation();
    const { layout, gutters, common, backgrounds, colors } = useTheme();
    const { touched, errors, setFieldTouched } = useFormikContext<any>();

    const selectBottomSheetRef = useRef<BottomSheetModalMethods>(null);

    const [selectedValue, setSelectedValue] = useState<string | undefined>(
      defaultValue,
    );
    const [error, setError] = useState<string | undefined>();

    useEffect(() => {
      //this was needed somehow
      setSelectedValue(defaultValue);
    }, [defaultValue]);

    useEffect(() => {
      if (touched[name] && errors[name]) {
        setTimeout(() => {
          setError(errors[name] as string);
        }, 1000);
      } else if (error) {
        setTimeout(() => {
          setError(undefined);
        }, 1000);
      }
    }, [touched[name], errors[name]]);

    const handlePress = useCallback(() => {
      selectBottomSheetRef.current?.present();
      setFieldTouched(name, true);
    }, [name, setFieldTouched]);

    const handleSelectChange = useCallback(
      (value?: string) => {
        onChange(value);
        setSelectedValue(value);
        setTimeout(() => {
          selectBottomSheetRef.current?.close();
        }, closeTimeout);
      },
      [onChange, closeTimeout],
    );

    return (
      <View style={[layout.col]}>
        <View style={isRTL ? layout.rowReverse : layout.row}>
          <BaseText
            variant={TextVariant.XM}
            color={'gray500'}
            weight={TextWeight.Regular}>
            {label}
          </BaseText>
        </View>
        <Spacer height={moderateScale(10)} />
        <TouchableOpacity
          onPress={handlePress}
          style={[
            layout.row,
            isRTL && layout.rowReverse,
            layout.center,
            layout.justifyBetween,
            gutters.paddingHorizontal_16,
            backgrounds.light,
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
          <View
            style={[
              layout.row,
              isRTL && layout.rowReverse,
              layout.itemsCenter,
              gutters.columnGap_5,
              gutters.marginTop_12,
            ]}>
            <InfoIcon
              width={12}
              height={12}
              color={colors.error}
              style={{ flex: 0.1 }}
            />
            <BaseText variant={TextVariant.S} color={'error'}>
              {error}
            </BaseText>
          </View>
        )}
        <BottomSheetContainer
          name={'select'}
          ref={selectBottomSheetRef}
          handleComponent={() => null}
          enableDismissOnClose
          onDismiss={() => selectBottomSheetRef.current?.close()}
          snapPoints={['50%']}>
          <View
            style={[
              gutters.paddingHorizontal_20,
              gutters.paddingTop_20,
              isRTL ? layout.rowReverse : layout.row,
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
                onPress={() => selectBottomSheetRef.current?.close()}
                style={[layout.center]}
              />
            </View>
          </View>
          <BottomSheetScrollView style={[common.roundTopBox20, layout.flex_1]}>
            <SelectMerchantLevel
              defaultValue={selectedValue}
              onChange={handleSelectChange}
              options={optionList ?? []}
            />
          </BottomSheetScrollView>
        </BottomSheetContainer>
      </View>
    );
  },
);

export type EditAddressProps = {
  governorateList?: any;
  defaultGov?: string;
  defaultArea?: string;
  defaultStreet?: string;
  updateAddressData?: (newData: {
    form_updated_governorate?: string | undefined;
    form_updated_police_station?: string | undefined;
    form_updated_street?: string | undefined;
    form_address_on_id: string;
  }) => void;
};

const EditAddress: FC<EditAddressProps> = ({
  governorateList = [],
  defaultGov,
  defaultArea,
  defaultStreet,
  updateAddressData,
}) => {
  const { t } = useTranslation(['common']);
  const { layout, gutters, colors } = useTheme();
  const [defaultAreaState, setDefaultAreaState] = useState(defaultArea);

  const citiesList = useMemo(() => {
    return governorateList?.values?.map((gov: any) => ({
      key: gov?.key,
      value: gov?.value,
      areas: gov?.children?.content?.map((area: any) => ({
        key: area?.key,
        value: area?.value,
      })),
    }));
  }, [governorateList?.values]);

  const validationSchema = Yup.object().shape({
    governorate: Yup.string().required(t('Governorate is required')),
    policeStation: Yup.string().required(t('Area is required')),
    street: Yup.string().required(t('Street address is required')),
  });

  const handleSubmitForm = useCallback(
    (values: {
      governorate: string;
      policeStation: string;
      street: string;
    }) => {
      const { governorate, policeStation, street } = values;
      const dataToSend = {
        form_address_on_id: `${governorate} ${policeStation} ${street}`,
        ...(street ? { form_updated_street: street } : {}),
        ...(policeStation
          ? { form_updated_police_station: policeStation }
          : {}),
        ...(governorate ? { form_updated_governorate: governorate } : {}),
      };

      updateAddressData?.(dataToSend);
    },
    [updateAddressData],
  );

  const handleGovernorateChange = useCallback(
    (val: any, setFieldValue: any) => {
      setFieldValue('governorate', val);
      setTimeout(() => {
        setFieldValue('policeStation', '');
        setFieldValue('street', '');
        setDefaultAreaState(undefined);
      }, 0);
    },
    [],
  );

  const handlePoliceStationChange = useCallback(
    (val: string, setFieldValue: any) => {
      setFieldValue('policeStation', val);
      setTimeout(() => {
        setFieldValue('street', '');
      }, 0);
    },
    [],
  );

  return (
    <View style={[layout.fullWidth, layout.fullHeight]}>
      <Formik
        initialValues={{
          governorate: '',
          policeStation: '',
          street: defaultStreet ?? '',
        }}
        validationSchema={validationSchema}
        onSubmit={handleSubmitForm}>
        {({
          handleSubmit,
          setFieldValue,
          // setFieldTouched,
          values,
          // errors,
          // touched,
          isValid,
          dirty,
        }) => {
          return (
            <View
              style={[
                layout.flex_1,
                gutters.marginHorizontal_20,
                gutters.rowGap_20,
              ]}>
              <SelectComponent
                name={'governorate'}
                label={t('edit_address.governorate')}
                placeholder={t('edit_address.default_select_placeholder')}
                defaultValue={defaultGov}
                optionList={citiesList}
                onChange={val => handleGovernorateChange(val, setFieldValue)}
              />
              <SelectComponent
                name={'policeStation'}
                label={t('edit_address.area')}
                placeholder={t('edit_address.default_select_placeholder')}
                defaultValue={defaultAreaState}
                optionList={
                  citiesList?.find(
                    (city: any) =>
                      city?.value === values.governorate ||
                      city?.value === defaultGov,
                  )?.areas
                }
                onChange={val =>
                  handlePoliceStationChange(val as string, setFieldValue)
                }
              />
              {/* <View
                style={[layout.col, gutters.rowGap_5, gutters.marginTop_20]}>
                <View style={isRTL ? layout.rowReverse : layout.row}>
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
                      height: moderateScale(56),
                    },
                    text: {
                      color: colors.dark,
                    },
                  }}
                  onChange={event => {
                    const { text } = event.nativeEvent;
                    setFieldValue('street', text, true);
                    setFieldTouched('street', true);
                  }}
                />
                {touched.street && errors.street && (
                  <View
                    style={[
                      layout.row,
                      isRTL && layout.rowReverse,
                      layout.itemsCenter,
                      gutters.columnGap_5,
                      gutters.marginTop_12,
                    ]}>
                    <InfoIcon
                      width={12}
                      height={12}
                      color={colors.error}
                      style={{ flex: 0.1 }}
                    />
                    <BaseText variant={TextVariant.S} color={'error'}>
                      {errors.street}
                    </BaseText>
                  </View>
                )}
              </View> */}

              <FormikTextInput
                name={'street'}
                label={t('edit_address.full_address')}
                placeholder={t('edit_address.full_address')}
                isBottomSheet
              />

              <BaseButton
                label={t('edit_address.update')}
                style={{ marginTop: 20 }}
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
          );
        }}
      </Formik>
    </View>
  );
};

export default EditAddress;
