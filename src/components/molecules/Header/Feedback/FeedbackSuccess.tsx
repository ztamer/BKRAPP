import { View } from 'react-native';
import React from 'react';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { FeedbackImage, CloseIcon } from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import { useDispatch } from 'react-redux';
import { FeedbackModule } from '@/store/localStore';
import { useTranslation } from 'react-i18next';

const FeedbackSuccess = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation('common');
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
      }}>
      <View
        style={{
          height: moderateScale(400),
          backgroundColor: '#F9FBEA',
          marginHorizontal: moderateScale(20),
          borderRadius: 15,
          marginTop: moderateScale(150),
          position: 'relative',
        }}>
        <View
          style={{
            alignItems: 'center',
            marginTop: moderateScale(10),
            marginHorizontal: moderateScale(10),
          }}>
          <FeedbackImage width={moderateScale(200)} />
          <BaseText variant={TextVariant.H1}>
            {t('FEEDBACK.THANK_YOU')}
          </BaseText>
          <BaseText variant={TextVariant.M} textAlign={'center'}>
            {t('FEEDBACK.FEEDBACK_SENT')}
          </BaseText>
        </View>
        <View
          style={{
            position: 'absolute',
            top: 20,
            right: 20,
          }}>
          <CloseIcon
            onPress={() => {
              dispatch(FeedbackModule.actions.resetFeedbackAction());
            }}
          />
        </View>
      </View>
    </View>
  );
};

export default FeedbackSuccess;
