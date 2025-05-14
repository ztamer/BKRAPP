import { BaseButton, BaseText, TextInputField } from '@/components/atoms';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import useBottomTabToggle from '@/hooks/useBottomTabToggle';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import useOTPChallengeMethods from '@/hooks/useOTPChallengeMethods';
import { AuthLocalModule, UserIdentityModule } from '@/store/localStore';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { useFormik } from 'formik';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Keyboard, TouchableWithoutFeedback, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';

function ResetPasswordScreen({
  navigation,
}: AppScreenProps<Pages.RESET_PASSWORD>) {
  const { gutters, layout, colors } = useTheme();
  const { t } = useTranslation(['login']);
  useBottomTabToggle({ navigation });
  useOTPChallengeMethods();
  const dispatch = useDispatch();

  const { isRTL } = useLanguageOrientation();

  const getPasswordResponse = useSelector(
    AuthLocalModule.selectors.getResetPassResponse,
  );
  const getAuthLocalError = useSelector(
    AuthLocalModule.selectors.getAuthLocalError,
  );

  const loading = useSelector(AuthLocalModule.selectors.getAuthLocalLoading);

  useEffect(() => {
    if (getAuthLocalError || getPasswordResponse) {
      dispatch(UserIdentityModule.actions.disableChangeRecipientAction(false));
      if (getPasswordResponse) {
        navigation.navigate(Pages.CHANGE_PASSWORD_FORM_SCREEN);
      }
    }
  }, [getPasswordResponse, getAuthLocalError]);

  const form = useFormik({
    initialValues: {
      mobileNumber: '',
    },
    validationSchema: Yup.object().shape({
      mobileNumber: Yup.string()
        .required(t('login:ResetPasswordScreen.mobile_required'))
        .matches(
          /^01[0-9]{9}$|^٠١[٠-٩]{9}$/,
          t('login:ResetPasswordScreen.mobile_number_validation'),
        ),
    }),
    validateOnMount: true,
    onSubmit: values => {
      dispatch(UserIdentityModule.actions.disableChangeRecipientAction(true));

      dispatch(
        AuthLocalModule.actions.startResetPasswordAction({
          username: values.mobileNumber,
        }),
      );
    },
  });

  return (
    <SafeScreen
      title={t('login:ResetPasswordScreen.title')}
      displayBackIcon
      customBackAction={() => {
        navigation.goBack();
      }}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View
          style={[
            layout.flex_1,
            layout.col,
            layout.justifyBetween,
            gutters.paddingHorizontal_20,
          ]}>
          <View
            style={[
              gutters.marginVertical_16,
              layout.justifyBetween,
              gutters.rowGap_14,
            ]}>
            <BaseText
              textAlign={isRTL ? 'right' : 'left'}
              style={{
                color: colors.gray500,
                fontWeight: '400',
                fontSize: moderateScale(16),
              }}>
              {t('login:ResetPasswordScreen.input_title')}
            </BaseText>

            <View style={[layout.row, gutters.columnGap_14]}>
              <TextInputField
                key={'new-mobile'}
                keyboardType={'number-pad'}
                onChangeText={(newMob: string) => {
                  form.setFieldValue(
                    'mobileNumber',
                    // eslint-disable-next-line no-useless-escape
                    newMob.replace(/[.,\-]/g, ''),
                  );
                }}
                placeholder={t('login:ResetPasswordScreen.input_hint')}
                value={form?.values?.mobileNumber}
                onBlur={form.handleBlur('mobileNumber')}
                errorMessage={form.errors?.mobileNumber}
                isError={
                  !!form.errors?.mobileNumber && form.touched.mobileNumber
                }
              />
            </View>
            <BaseText
              textAlign={'left'}
              style={{
                color: colors.gray500,
                fontWeight: '400',
                fontSize: moderateScale(14),
              }}>
              {t('login:ChangeRecipient.change_number_description')}
            </BaseText>
          </View>
          <View style={[layout.fullWidth, gutters.marginBottom_10]}>
            <BaseButton
              onPress={form.handleSubmit}
              width={layout.fullWidth}
              label={t('login:ResetPasswordScreen.button_title')}
              type={'darkPrimary'}
              labelStyle={[{ color: '#C3D72D' }]}
              withShadow
              disabled={!form.isValid || loading}
              isLoading={loading}
            />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </SafeScreen>
  );
}

export default ResetPasswordScreen;
