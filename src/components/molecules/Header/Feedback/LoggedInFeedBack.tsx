import { View, KeyboardAvoidingView } from 'react-native';
import React from 'react';
import { useTheme } from '@/theme';
import { Formik } from 'formik';
import { moderateScale } from '@/helpers/dim';
import FormikTextInput from '@/components/atoms/TextInput/FormikTextInput';
import { BaseButton } from '@/components/atoms';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { FeedbackModule } from '@/store/localStore';
import * as Yup from 'yup';
import { useCurrentUser } from '@/hooks/useCurrentUser';

const LoggedInFeedBack = () => {
  const { t } = useTranslation(['common']);
  const { gutters, layout, backgrounds } = useTheme();
  const dispatch = useDispatch();
  const { user } = useCurrentUser();
  const isSubmittingForm = useSelector(
    FeedbackModule.selectors.isSubmittingFeedback,
  );

  const validationSchema = Yup.object().shape({
    form_comment: Yup.string().required(t('FEEDBACK.FEEDBACK_REQUIRED')),
  });
  console.log('user', user);

  return (
    <View>
      <Formik
        initialValues={{
          form_user_id: user?.userApp?.user?.id,
          isResolved: true,
          form_customer_type: 'CUSTOMER',
          form_comment: '',
          isFeedback: true,
        }}
        validationSchema={validationSchema}
        onSubmit={values => {
          dispatch(
            FeedbackModule.actions.addFeedbackAction({
              additionalData: { ...values },
            }),
          );
        }}>
        {({ values, submitForm }) => {
          return (
            <View>
              <KeyboardAvoidingView behavior={'padding'}>
                <FormikTextInput
                  name={'form_comment'}
                  label={t('FEEDBACK.LET_US_KNOW')}
                  placeholder={t('FEEDBACK.RATE_YOUR_EXPERIENCE')}
                  value={values.form_comment}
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
                onPress={() => {
                  void submitForm();
                }}
                isLoading={isSubmittingForm}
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
            </View>
          );
        }}
      </Formik>
    </View>
  );
};

export default LoggedInFeedBack;
