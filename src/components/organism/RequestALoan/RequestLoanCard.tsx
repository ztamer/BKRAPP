import { BaseButton } from '@/components/atoms';
import { RequestLoanIcon } from '@/components/atoms/Icons';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useTheme } from '@/theme';
import { FC, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';
import RequestLoanBottomSheet from '../BottomSheets/RequestLoanBottomSheet';
import { BottomSheetModal } from '@gorhom/bottom-sheet';

const RequestLoanCard: FC = () => {
  const { layout, gutters, borders, fonts } = useTheme();

  const { t } = useTranslation(['home']);
  const { isRTL } = useLanguageOrientation();
  const requestLoanBottomSheetRef = useRef<BottomSheetModal>(null);

  const presentRequestLoan = () => {
    requestLoanBottomSheetRef.current?.present();
  };

  return (
    <>
      <View
        style={[
          gutters.marginHorizontal_20,
          borders.rounded_20,
          layout.flex_1,
          layout.row,
          gutters.columnGap_20,
          gutters.paddingVertical_12,
          gutters.paddingHorizontal_16,
          gutters.paddingVertical_12,
          {
            borderWidth: 1,
            borderStyle: 'dotted',
            borderColor: 'rgba(138, 186, 191, 1)',
          },
        ]}>
        <View style={[layout.col, layout.flex_1]}>
          <View
            style={[
              layout.row,
              layout.justifyStart,
              gutters.marginBottom_16,
              isRTL && layout.rowReverse,
            ]}>
            <RequestLoanIcon />
            <View
              style={[
                layout.col,
                layout.justifyEnd,
                isRTL ? gutters.marginRight_8 : gutters.marginLeft_8,
                { maxWidth: '80%' },
              ]}>
              <Text
                style={[
                  fonts.size_16,
                  isRTL && fonts.textRight,
                  isRTL ? fonts.boldAR : fonts.bold,
                ]}>
                {t('new_member_here')}
              </Text>
              <Text
                style={[
                  fonts.size_16,
                  isRTL && fonts.textRight,
                  isRTL ? fonts.regularAR : fonts.regular,
                ]}>
                {t('new_member_description')}
              </Text>
            </View>
          </View>
          <BaseButton
            onPress={presentRequestLoan}
            label={t('apply_for_loan')}
            type={'darkPrimary'}
            width={'100%'}
            labelStyle={[
              { color: '#C3D72D', paddingHorizontal: isRTL ? 5 : 0 },
            ]}
          />
          <View />
        </View>
      </View>
      <RequestLoanBottomSheet ref={requestLoanBottomSheetRef} />
    </>
  );
};

export default RequestLoanCard;
