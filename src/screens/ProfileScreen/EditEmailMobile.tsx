import React, { useEffect } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { BaseButton, BaseText, TextInputField } from '@/components/atoms';
import { useDispatch, useSelector } from 'react-redux';
import { updateProfileAction } from '@/store/localStore/userIdentityStore/action';
import { useTranslation } from 'react-i18next';
import { moderateScale } from '@/helpers/dim';
import * as Yup from 'yup';
import { FormikProvider, useFormik } from 'formik';
import { getLoaderSelector } from '@/store/localStore/userIdentityStore/selectors';
import {
  hideLoaderAction,
  showLoaderAction,
} from '@/store/localStore/globalLoader/action';
import { AuthModule } from '@retail/rise-frontend-state-management';
import SuccessToastProfileEdit from './SuccessToastProfileEdit';
import { UserIdentityModule } from '@/store/localStore';
import { useNavigation } from '@react-navigation/native';

const EditEmailMobile = ({
  route,
}: // navigation,
UserProfileScreenProps<Pages.EDIT_MOBILE_OR_EMAIL>) => {
  const { gutters, layout, borders, fonts, colors } = useTheme();
  const navigation = useNavigation();
  const { isMobileEdit } = route.params;
  const { t } = useTranslation(['profile', 'common']);
  const dispatch = useDispatch();
  const isOtpSuccess = useSelector(
    UserIdentityModule.selectors.isOTPSuccessSelector,
  );

  const isLoading = useSelector(getLoaderSelector);

  const handleOTPVerification = () => {
    dispatch(
      updateProfileAction(
        {
          type: isMobileEdit ? 'PHONE_NUMBER' : 'EMAIL',
          value: isMobileEdit ? form.values.phoneNumber : form.values?.email,
        },
        () => {
          dispatch(AuthModule.actions.whoAmiAction());
        },
      ),
    );
  };

  useEffect(() => {
    dispatch(isLoading ? showLoaderAction() : hideLoaderAction());
  }, [isLoading]);

  const form = useFormik<{ email: string; phoneNumber: string }>({
    initialValues: {
      email: '',
      phoneNumber: '',
    },
    validationSchema: Yup.object().shape({
      email: isMobileEdit ? Yup.string() : Yup.string().email().required(),
      phoneNumber: isMobileEdit ? Yup.string().required() : Yup.string(),
    }),
    enableReinitialize: true,
    validateOnMount: true,
    validateOnChange: true,
    onSubmit: () => {
      handleOTPVerification();
    },
  });

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    if (isOtpSuccess) {
      timeout = setTimeout(() => {
        dispatch(UserIdentityModule.actions.toggleOTPSuccess());
        navigation.goBack();
      }, 1500);
    }
    return () => {
      clearTimeout(timeout);
    };
  }, [isOtpSuccess]);
  return (
    <SafeScreen
      title={
        isMobileEdit
          ? t('edit_phone_number_title')
          : t('edit_email_address_title')
      }
      displayBackIcon>
      <View
        style={[
          layout.col,
          layout.justifyBetween,
          layout.flex_1,
          gutters.paddingHorizontal_20,
        ]}>
        <FormikProvider value={form}>
          <View
            style={[
              gutters.marginVertical_16,
              layout.justifyBetween,
              gutters.rowGap_14,
            ]}>
            <BaseText
              textAlign={'left'}
              style={{
                color: colors.gray500,
                fontWeight: '400',
                fontSize: moderateScale(16),
              }}>
              {isMobileEdit
                ? t('phone_number_label')
                : t('email_address_label')}
            </BaseText>
            <View style={[layout.row, gutters.columnGap_14]}>
              {isMobileEdit ? (
                <TextInputField
                  key={'new-mobile'}
                  keyboardType={'phone-pad'}
                  onChangeText={(newMob: string) => {
                    form.setFieldValue('phoneNumber', newMob);
                  }}
                  value={form.values?.phoneNumber}
                  onBlur={form.handleBlur('phoneNumber')}
                  errorMessage={form.errors?.phoneNumber}
                  customStyle={{
                    textContainer: [
                      borders.rounded_12,
                      gutters.paddingHorizontal_16,
                      {
                        borderWidth: 2,
                        borderColor: 'rgba(0, 106, 115, 1)',
                        shadowColor: '#006A73',
                        backgroundColor: '#fff',
                        shadowOffset: { width: 1, height: 1 },
                        shadowOpacity: 0.4,
                        shadowRadius: 20,
                        elevation: 5,
                      },
                    ],
                    text: [
                      fonts.size_16,
                      {
                        fontWeight: '100',
                      },
                    ],
                  }}
                />
              ) : (
                <TextInputField
                  key={'new-email'}
                  keyboardType={'email-address'}
                  onChangeText={(e: string) => {
                    form.setFieldValue('email', e);
                  }}
                  value={form.values?.email}
                  onBlur={form.handleBlur('email')}
                  errorMessage={form.errors?.email}
                  customStyle={{
                    textContainer: [
                      borders.rounded_12,
                      gutters.paddingHorizontal_16,
                      {
                        borderWidth: 2,
                        borderColor: 'rgba(0, 106, 115, 1)',
                        shadowColor: '#006A73',
                        backgroundColor: '#fff',
                        shadowOffset: { width: 1, height: 1 },
                        shadowOpacity: 0.4,
                        shadowRadius: 20,
                        elevation: 5,
                      },
                    ],
                    text: [
                      fonts.size_16,
                      {
                        fontWeight: '100',
                      },
                    ],
                  }}
                />
              )}
            </View>
          </View>
        </FormikProvider>
        <View style={(layout.center, layout.fullWidth)}>
          {isOtpSuccess && (
            <View
              style={
                (layout.center, layout.fullWidth, gutters.paddingBottom_15)
              }>
              <SuccessToastProfileEdit
                title={
                  isMobileEdit
                    ? t('common:MOBILE_SUCCESS')
                    : t('common:EMAIL_SUCCESS')
                }
              />
            </View>
          )}
          <BaseButton
            onPress={form.handleSubmit}
            width={layout.fullWidth}
            label={
              isMobileEdit
                ? t('verify_number_action_label')
                : t('verify_email_action_label')
            }
            type={'darkPrimary'}
            labelStyle={[{ color: '#C3D72D' }]}
            withShadow
            disabled={!form.isValid}
            style={[gutters.marginBottom_24]}
          />
        </View>
      </View>
    </SafeScreen>
  );
};

export default EditEmailMobile;
