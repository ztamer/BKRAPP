import { KeyboardAvoidingView } from 'react-native';
import React from 'react';
import { Formik } from 'formik';
import { getDeviceUUIDAsString } from '@/services/appInfo';
import FormikTextInput from '@/components/atoms/TextInput/FormikTextInput';
import { BaseButton } from '@/components/atoms';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { FeedbackModule } from '@/store/localStore';
import * as Yup from 'yup';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';

const GuestModeFeedBack = () => {
  const { backgrounds, gutters, layout } = useTheme();
  const dispatch = useDispatch();
  const { t } = useTranslation(['common']);
  const isFeedbackSubmitting = useSelector(
    FeedbackModule.selectors.isSubmittingFeedback,
  );

  const validationSchema = Yup.object().shape({
    content: Yup.string().required(t('FEEDBACK.FEEDBACK_REQUIRED')),
    customerName: Yup.string().required(t('FEEDBACK.CUSTOMER_NAME_REQUIRED')),
    phoneNumber: Yup.string().required(t('FEEDBACK.PHONE_NUMBER_REQUIRED')),
  });

  return (
    <BottomSheetScrollView
      contentContainerStyle={{
        flexGrow: 1,
        paddingBottom: 20,
      }}
      keyboardShouldPersistTaps={'handled'}
      nestedScrollEnabled>
      <Formik
        initialValues={{
          phoneNumber: '',
          customerName: '',
          content: '',
          deviceId: getDeviceUUIDAsString(),
          isPublic: true,
        }}
        validationSchema={validationSchema}
        onSubmit={values => {
          dispatch(FeedbackModule.actions.addFeedbackAction(values));
        }}>
        {({ values, submitForm }) => {
          return (
            <>
              <FormikTextInput
                name={'phoneNumber'}
                label={t('FEEDBACK.PHONE_NUMBER')}
                placeholder={t('FEEDBACK.PHONE_NUMBER')}
                value={values.phoneNumber}
                isBottomSheet
              />
              <FormikTextInput
                name={'customerName'}
                label={t('FEEDBACK.NAME')}
                placeholder={t('FEEDBACK.NAME')}
                value={values.customerName}
                isBottomSheet
              />
              <KeyboardAvoidingView behavior={'padding'}>
                <FormikTextInput
                  name={'content'}
                  label={t('FEEDBACK.LET_US_KNOW')}
                  placeholder={t('FEEDBACK.RATE_YOUR_EXPERIENCE')}
                  value={values.content}
                  numberOfLines={5}
                  customStyle={{
                    textContainer: {
                      height: moderateScale(120),
                    },
                  }}
                  multiline
                  isBottomSheet
                />
              </KeyboardAvoidingView>
              <BaseButton
                isLoading={isFeedbackSubmitting}
                onPress={() => {
                  void submitForm();
                }}
                label={t('common:Done')}
                style={[
                  gutters.marginTop_24,
                  gutters.marginBottom_16,
                  gutters.marginHorizontal_10,
                  backgrounds.primary,
                  layout.center,
                  {
                    shadowColor: '#006A73',
                    shadowOffset: {
                      width: 15,
                      height: 4,
                    },
                    shadowOpacity: 0.25,
                    shadowRadius: 20,
                    elevation: 15,
                  },
                ]}
                width={moderateScale(305)}
                height={moderateScale(48)}
                labelStyle={[{ color: '#C3D72D', fontSize: 17 }]}
              />
            </>
          );
        }}
      </Formik>
    </BottomSheetScrollView>
  );
};

export default GuestModeFeedBack;
