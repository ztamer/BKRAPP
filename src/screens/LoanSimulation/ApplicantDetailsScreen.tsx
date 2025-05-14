'use no memo';

/* eslint-disable no-restricted-imports */

//! this was transformed directly from formio custom component => it's always open for enhancement
import { BaseButton } from '@/components/atoms';
import {
  BaseText,
  TextVariant,
  TextWeight,
} from '@/components/atoms/BaseText/BaseText';
import { DropDownArrowIcon, InfoIcon } from '@/components/atoms/Icons';
import FormikTextInput from '@/components/atoms/TextInput/FormikTextInput';
import { Workflows } from '@/enums/Workflows';
import { moderateScale } from '@/helpers/dim';
import useBlockNavigation from '@/hooks/onboarding/useBlockNavigation';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useTheme } from '@/theme';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { Task } from '@retail/rise-frontend-state-management/lib/modules/business-process/types';
import { FormikProvider, useFormik } from 'formik';
import React, {
  Dispatch,
  FC,
  memo,
  RefObject,
  SetStateAction,
  useCallback,
  useEffect,
  useState,
} from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';
import LastEducationLevelBottomSheet from './BottomSheets/LastEducationLevelBottomSheet';
import LastYearSchoolNameBottomSheet from './BottomSheets/LastYearSchoolNameBottomSheet';
import useApplicantDetailsSelectData from '@/hooks/onboarding/useApplicantDetailsSelectData';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import * as _ from 'lodash';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import i18next from 'i18next';
import { Languages } from '@/enums/Languages';
import { sharedLocalStorage, SharedStorageKeys } from '@/localStorage';

export type ApplicantDetailsInitialValue = {
  form_dependent_isNew: boolean;
  form_dependent_dependent_first_name: string;
  form_dependent_dependent_last_name: string;
  form_dependent_currentAcademicYearId: string;
  form_dependent_form_last_educational_level: string;
  form_dependent_lastMerchantBranchId: string;
  form_dependent_dependent_last_year_school_name: string;
  form_dependent_selectedGrade: string;
  form_dependent_studentId: string;
  form_dependent_lastMerchantBranchName_ar: string;
  form_dependent_lastMerchantBranchName: string;
  form_dependent_selectedGrade_ar: string;
};

interface IApplicantDetailsProps {
  initialValues: ApplicantDetailsInitialValue;
  handleCustomEvent: (eventName: string, data?: Record<string, any>) => void;
  lastYearSchoolNameBottomSheetRef: RefObject<BottomSheetModalMethods>;
  lastEducationLevelBottomSheetRef: RefObject<BottomSheetModalMethods>;
  newReceivedData: Record<string, any> | undefined;
  setLoanRequestMapper: Dispatch<SetStateAction<Record<string, any>>>;
}

const ApplicantDetailsScreen: FC<IApplicantDetailsProps> = ({
  initialValues,
  handleCustomEvent,
  lastYearSchoolNameBottomSheetRef,
  lastEducationLevelBottomSheetRef,
  newReceivedData,
  setLoanRequestMapper,
}) => {
  const { t } = useTranslation<any>('formio');
  const dispatch = useDispatch();
  const { isRTL } = useLanguageOrientation();
  const { colors, layout, gutters, backgrounds } = useTheme();
  useBlockNavigation(false);
  const {
    schoolsList,
    academicYear,
    lastAcademicYearId,
    lastMerchantBranchId,
    defaultAcademicYears,
    lastYearSchoolOptions,
    fetchSchoolsList,
    handleLastYearSchoolSelection,
    handleLastEducationLevelSelection,
  } = useApplicantDetailsSelectData({
    newReceivedData,
    setLoanRequestMapper,
  });

  const [lastMerchantBranchIdError, setLastMerchantBranchIdError] = useState<
    string | undefined
  >();
  const [lastAcademicYearIdError, setLastAcademicYearIdError] = useState<
    string | undefined
  >();

  const task: Task = useSelector(BusinessProcessModule.selectors.taskSelector);

  const loading: boolean = useSelector(
    BusinessProcessModule.selectors.continueProcessLoadingSelector,
  );

  const {
    form_dependent_currentAcademicYearId: academicYearId,
    form_dependent_form_last_educational_level,
    form_dependent_isNew: isNew,
    form_dependent_lastMerchantBranchId,
    form_dependent_dependent_last_year_school_name,
    form_dependent_lastMerchantBranchName,
    form_dependent_lastMerchantBranchName_ar,
    form_dependent_selectedGrade,
    form_dependent_selectedGrade_ar,
    form_dependent_dependent_first_name,
    form_dependent_dependent_last_name,
    form_dependent_studentId,
  } = initialValues;

  const handleLastYearSchoolChange = useCallback(
    (value: { en: string; ar: string }) => {
      if (value) handleLastYearSchoolSelection(value);
      setTimeout(() => {
        lastYearSchoolNameBottomSheetRef?.current?.close();
      }, 2000);
    },
    [handleLastYearSchoolSelection],
  );

  const handleLastEducationLevelChange = useCallback(
    (value: { en: string; ar: string }) => {
      if (value) {
        handleLastEducationLevelSelection(value);
      }
      setTimeout(() => {
        lastEducationLevelBottomSheetRef?.current?.close();
      }, 2000);
    },
    [handleLastEducationLevelSelection],
  );

  const formSchema = (isNewToSchool: boolean, isOtherSchool: boolean) => {
    return Yup.object().shape({
      dependent_first_name: Yup.string()
        .nullable(false)
        .matches(/^[\p{L} ]+$/u, t('First name should only contain letters.'))
        .required(t('Please enter the applicant’s first name.')),
      dependent_last_name: Yup.string()
        .nullable(false)
        .matches(/^[\p{L} ]+$/u, t('Last name should only contain letters.'))
        .required(t('Please enter the applicant’s last name')),
      lastAcademicYearId: Yup.string().when([], {
        is: () => !isNewToSchool,
        then: Yup.string()
          .required(t('Please enter the Last Academic Year Grade.'))
          .nullable(false),
        otherwise: Yup.string().nullable(),
      }),
      lastMerchantBranchId: Yup.string().when([], {
        is: () => !isOtherSchool,
        then: Yup.string()
          .required(t('Please enter the last education level.'))
          .nullable(false),
        otherwise: Yup.string().nullable(),
      }),
      studentId: Yup.string().when([], {
        is: () => !isNewToSchool,
        then: Yup.string()
          .required(t('Applicant ID is required.'))
          .nullable(false),
        otherwise: Yup.string().nullable(),
      }),
    });
  };

  const formik = useFormik({
    initialValues: {
      dependent_first_name: form_dependent_dependent_first_name || '',
      dependent_last_name: form_dependent_dependent_last_name || '',
      lastAcademicYearId: form_dependent_form_last_educational_level || '',
      lastMerchantBranchId: form_dependent_lastMerchantBranchId || '',
      selected_merchant_name:
        form_dependent_dependent_last_year_school_name || '',
      selected_grade: form_dependent_selectedGrade || '',
      studentId: form_dependent_studentId || '',
    },
    validationSchema: formSchema(
      isNew,
      form_dependent_dependent_last_year_school_name === 'others',
    ),
    validateOnMount: true,
    // enableReinitialize: true,
    onSubmit: values => {
      const form_dependents = getPayload(values);
      if (!task) return;

      const { taskId } = task;
      const finalValues = { ...initialValues, form_dependents };
      for (const key of Object.keys(initialValues)) {
        if (key.startsWith('form_dependent_')) {
          //@ts-ignore-next-line
          delete finalValues[key];
        }
      }
      dispatch(
        BusinessProcessModule.actions.continueProcessAction({
          processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
          request: {
            additionalData: {
              ...finalValues,
            },
          },
          queryParams: {
            processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
            taskId,
          },
          id: taskId,
        }),
      );
    },
  });

  const getPayload = (event: Record<string, string>) => {
    let payload: Record<string, any>[] = [];

    if (isNew) {
      payload = [
        {
          dependent_name: `${event?.dependent_first_name} ${event?.dependent_last_name}`,
          dependent_first_name: event?.dependent_first_name,
          dependent_last_name: event?.dependent_last_name,
          studentId: event?.studentId,
          isNew,
        },
      ];
    } else {
      payload = [
        {
          dependent_name: `${event?.dependent_first_name} ${event?.dependent_last_name}`,
          dependent_first_name: event?.dependent_first_name,
          dependent_last_name: event?.dependent_last_name,
          ...(event?.lastMerchantBranchId &&
          form_dependent_dependent_last_year_school_name !== 'others'
            ? { lastMerchantBranchId: Number(event?.lastMerchantBranchId) }
            : {}),
          currentAcademicYearId: Number(academicYearId),
          studentId: event?.studentId,
          isNew,
          form_last_educational_level: form_dependent_selectedGrade,
          ...(form_dependent_dependent_last_year_school_name === 'others'
            ? {
                dependent_last_year_school_name:
                  form_dependent_dependent_last_year_school_name,
              }
            : {}),
          form_dependent_form_last_educational_level,
        },
      ];
    }

    return payload;
  };

  const changeLanguage = async () => {
    await i18next.changeLanguage(Languages.EN);
    sharedLocalStorage.set(SharedStorageKeys.Lang, i18next.language);
  };

  useEffect(() => {
    changeLanguage();
  }, []);

  useEffect(() => {
    if (!(schoolsList && schoolsList.length)) {
      fetchSchoolsList();
    }
  }, []);

  useEffect(() => {
    if (form_dependent_lastMerchantBranchId) {
      formik.setFieldValue(
        'lastMerchantBranchId',
        form_dependent_lastMerchantBranchId,
        true,
      );
      formik.validateField('lastMerchantBranchId');
    }

    if (form_dependent_form_last_educational_level) {
      formik.setFieldValue(
        'lastAcademicYearId',
        form_dependent_form_last_educational_level,
        true,
      );
      formik.validateField('lastAcademicYearId');
    }
  }, [
    form_dependent_lastMerchantBranchId,
    form_dependent_form_last_educational_level,
  ]);

  useEffect(() => {
    if (
      formik.touched.lastMerchantBranchId &&
      formik.errors.lastMerchantBranchId
    ) {
      setTimeout(() => {
        setLastMerchantBranchIdError(
          formik.errors.lastMerchantBranchId as string,
        );
      }, 1000);
    } else if (lastMerchantBranchIdError) {
      setTimeout(() => {
        setLastMerchantBranchIdError(undefined);
      }, 1000);
    }
  }, [
    formik.touched.lastMerchantBranchId,
    formik.errors.lastMerchantBranchId,
    lastMerchantBranchIdError,
  ]);

  useEffect(() => {
    if (formik.touched.lastAcademicYearId && formik.errors.lastAcademicYearId) {
      setTimeout(() => {
        setLastAcademicYearIdError(formik.errors.lastAcademicYearId as string);
      }, 1000);
    } else if (lastAcademicYearIdError) {
      setTimeout(() => {
        setLastAcademicYearIdError(undefined);
      }, 1000);
    }
  }, [
    formik.touched.lastAcademicYearId,
    formik.errors.lastAcademicYearId,
    lastAcademicYearIdError,
  ]);

  const formSection = (
    <FormikProvider value={formik}>
      <View style={styles.formContainer}>
        <Text style={styles.headerText}>{t('Fill out applicant details')}</Text>
        <Text style={styles.subHeaderText}>
          {t(
            'Please provide the following information for the applicant you are applying for.',
          )}
        </Text>

        <FormikTextInput
          name={'dependent_first_name'}
          label={t('Applicant First Name')}
          placeholder={t('Applicant firstname')}
        />

        <FormikTextInput
          name={'dependent_last_name'}
          label={t('Applicant Last Name')}
          placeholder={t('Applicant lastname')}
        />

        <View style={gutters.marginTop_15}>
          <View
            style={[
              isRTL ? layout.rowReverse : layout.row,
              gutters.marginBottom_10,
            ]}>
            <BaseText
              variant={TextVariant.XM}
              color={'gray500'}
              weight={TextWeight.Regular}>
              {t('Last Year School Name')}
            </BaseText>
          </View>

          <TouchableOpacity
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
            ]}
            onPress={() => {
              formik.setFieldValue(
                'lastMerchantBranchId',
                form_dependent_lastMerchantBranchId,
                true,
              );
              formik.validateField('lastMerchantBranchId');
              handleCustomEvent('lastYearSchoolNameBottomSheet');
              formik.setFieldTouched('lastMerchantBranchId', true);
            }}>
            <BaseText
              weight={TextWeight.SemiBold}
              variant={TextVariant.M}
              numberOfLines={1}
              ellipsizeMode={'tail'}
              style={[
                {
                  flex:
                    form_dependent_lastMerchantBranchName_ar ||
                    form_dependent_lastMerchantBranchName
                      ? 1
                      : 0.9,
                },
                layout.fullWidth,
              ]}>
              {isRTL
                ? form_dependent_lastMerchantBranchName_ar ||
                  t('Last Year School Name')
                : form_dependent_lastMerchantBranchName ||
                  t('Last Year School Name')}
            </BaseText>
            <DropDownArrowIcon width={16} height={16} style={{ flex: 0.1 }} />
          </TouchableOpacity>
          {lastMerchantBranchIdError && (
            <View
              style={{
                flexDirection: 'row',
                marginTop: 2,
                columnGap: 5,
                alignItems: 'center',
              }}>
              <InfoIcon
                color={colors.error}
                width={12}
                height={12}
                style={{ flex: 0.1 }}
              />
              <BaseText
                variant={TextVariant.S}
                color={'error'}
                style={isRTL && { textAlign: 'right' }}>
                {lastMerchantBranchIdError}
              </BaseText>
            </View>
          )}
        </View>

        {!isNew && (
          <>
            <View style={gutters.marginTop_15}>
              <View
                style={[
                  isRTL ? layout.rowReverse : layout.row,
                  gutters.marginBottom_10,
                ]}>
                <BaseText
                  variant={TextVariant.XM}
                  color={'gray500'}
                  weight={TextWeight.Regular}>
                  {t('Last Education Level')}
                </BaseText>
              </View>

              <TouchableOpacity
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
                ]}
                onPress={() => {
                  formik.setFieldValue(
                    'lastAcademicYearId',
                    form_dependent_form_last_educational_level,
                    true,
                  );
                  formik.validateField('lastAcademicYearId');
                  handleCustomEvent('lastEducationLevelBottomSheet');
                  formik.setFieldTouched('lastAcademicYearId', true);
                }}>
                <BaseText
                  weight={TextWeight.SemiBold}
                  variant={TextVariant.M}
                  numberOfLines={1}
                  ellipsizeMode={'tail'}
                  style={[
                    {
                      flex:
                        form_dependent_selectedGrade_ar ||
                        form_dependent_selectedGrade
                          ? 1
                          : 0.9,
                    },
                    layout.fullWidth,
                  ]}>
                  {isRTL
                    ? form_dependent_selectedGrade_ar ||
                      t('Last Education Level')
                    : form_dependent_selectedGrade || t('Last Education Level')}
                </BaseText>
                <DropDownArrowIcon
                  width={16}
                  height={16}
                  style={{ flex: 0.1 }}
                />
              </TouchableOpacity>
              {lastAcademicYearIdError && (
                <View
                  style={{
                    flexDirection: 'row',
                    marginTop: 2,
                    columnGap: 5,
                    alignItems: 'center',
                  }}>
                  <InfoIcon
                    color={colors.error}
                    width={12}
                    height={12}
                    style={{ flex: 0.1 }}
                  />
                  <BaseText
                    variant={TextVariant.S}
                    color={'error'}
                    style={isRTL && { textAlign: 'right' }}>
                    {lastAcademicYearIdError}
                  </BaseText>
                </View>
              )}
            </View>

            <FormikTextInput
              name={'studentId'}
              label={t('Last Year Student ID')}
              placeholder={t('Applicant ID')}
            />
          </>
        )}
      </View>
    </FormikProvider>
  );

  return (
    <KeyboardAwareScrollView>
      <View style={styles.container}>
        {formSection}

        <BaseButton
          label={t('Submit Application')}
          style={{ marginTop: 20 }}
          type={'darkPrimary'}
          disabled={!formik.dirty || !formik.isValid}
          isLoadingWithText={loading}
          width={'100%'}
          labelStyle={{
            color: colors.primaryLime,
          }}
          withShadow
          onPress={loading ? () => {} : formik.handleSubmit}
        />

        <BaseText
          variant={TextVariant.S}
          textAlign={'center'}
          style={gutters.marginTop_20}>
          {t('Email verification will be required.')}
        </BaseText>
      </View>

      <LastYearSchoolNameBottomSheet
        ref={lastYearSchoolNameBottomSheetRef}
        onChange={handleLastYearSchoolChange}
        defaultValue={lastMerchantBranchId}
        //@ts-ignore-next-line
        options={lastYearSchoolOptions}
      />
      <LastEducationLevelBottomSheet
        ref={lastEducationLevelBottomSheetRef}
        defaultValue={lastAcademicYearId?.toString()}
        onChange={handleLastEducationLevelChange}
        options={
          defaultAcademicYears && defaultAcademicYears.length !== 0
            ? defaultAcademicYears
            : academicYear ?? []
        }
      />
    </KeyboardAwareScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
    paddingBottom: '10%',
  },
  headerContainer: { marginBottom: 16 },
  headerText: { fontSize: 20, fontWeight: 'bold', color: '#000' },
  subHeaderText: { fontSize: 16, color: '#000' },
  formContainer: {
    rowGap: 10,
    marginBottom: '15%',
  },
});

export default memo(
  ApplicantDetailsScreen,
  (prev, curr) =>
    _.isEqual(prev.initialValues, curr.initialValues) &&
    _.isEqual(prev.newReceivedData, curr.newReceivedData),
);
