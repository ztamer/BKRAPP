import { BaseText } from '@/components/atoms';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { Modals } from '@/enums/Pages';
import { useTheme } from '@/theme';
import { BottomSheetRefType } from '@/types/schemas/types';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { forwardRef } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { Text, View } from 'react-native';

type IndicativeInterestRateSheetProps = {
  feesPercentage:
    | string
    | 0
    | {
        startValue: string;
        endValue: string;
      };
};

const IndicativeInterestRateSheet = forwardRef<
  BottomSheetModalMethods,
  IndicativeInterestRateSheetProps
>(({ feesPercentage }, ref) => {
  const { t } = useTranslation(['loan']);
  const { gutters, fonts } = useTheme();

  return (
    <BottomSheetContainer
      name={Modals.INDICATIVE_INTEREST_RATE}
      ref={ref}
      enableDismissOnClose
      indicatorStyle={{ backgroundColor: '#DEEBED' }}
      snapPoints={['40%']}>
      <CombinedHeaderLayout
        actionText={t('SimulatorScreen.Indicative_Interest_Rate')}
        isLoading={false}
        handleClose={() => {
          (ref as BottomSheetRefType)?.current?.close();
        }}>
        <View style={gutters.paddingHorizontal_14}>
          <BaseText style={[fonts.size_16, fonts.gray500, { lineHeight: 24 }]}>
            <Trans
              t={t}
              i18nKey={'interest_rate_description'}
              values={{
                feesPercentage: Number(feesPercentage ?? 0) * 100,
              }}
              components={{
                strong: <Text style={[fonts.bold, { color: 'black' }]} />,
              }}
            />
          </BaseText>
        </View>
      </CombinedHeaderLayout>
    </BottomSheetContainer>
  );
});

export default IndicativeInterestRateSheet;
