import { BaseText } from '@/components/atoms';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { Modals } from '@/enums/Pages';
import { formatNumber, formatNumberStandard } from '@/helpers/utils';
import { useTheme } from '@/theme';
import { BottomSheetRefType } from '@/types/schemas/types';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { forwardRef } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

type TotalLoanAmountBottomSheetProps = {
  feesPercentage:
    | string
    | 0
    | {
        startValue: string;
        endValue: string;
      };
};
const TotalLoanAmountBottomSheet = forwardRef<
  BottomSheetModalMethods,
  TotalLoanAmountBottomSheetProps
>(({ feesPercentage }, ref) => {
  const { t } = useTranslation(['loan']);
  const { gutters, fonts } = useTheme();
  return (
    <BottomSheetContainer
      name={Modals.TOTAL_LOAN_AMOUNT}
      ref={ref}
      indicatorStyle={{ backgroundColor: '#DEEBED' }}
      enableDismissOnClose
      backDropColor={'black'}
      onDismiss={() => {}}
      snapPoints={['50%']}>
      <CombinedHeaderLayout
        actionText={t('SimulatorScreen.Total_Amount')}
        isLoading={false}
        handleClose={() => (ref as BottomSheetRefType)?.current?.close()}>
        <View style={gutters.marginHorizontal_16}>
          <BaseText style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
            <Trans
              t={t}
              i18nKey={'total_loan_amount_description'}
              values={{
                feesPercentage: formatNumberStandard(
                  Number(feesPercentage ?? 0) * 100,
                ),
              }}
              components={{
                strong: (
                  <Text
                    style={[
                      fonts.bold,
                      gutters.marginHorizontal_10,
                      { color: 'black' },
                    ]}
                  />
                ),
              }}
            />
          </BaseText>
          <BaseText style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
            {t('total_loan_amount_example', {
              feesPercentage: formatNumber(Number(feesPercentage ?? 0) * 100),
            })}
          </BaseText>
        </View>
      </CombinedHeaderLayout>
    </BottomSheetContainer>
  );
});
export default TotalLoanAmountBottomSheet;
