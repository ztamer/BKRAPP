import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { Modals } from '@/enums/Pages';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { forwardRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/theme';
import { View } from 'react-native';
import { BaseButton, BaseText } from '@/components/atoms';
import { BackArrowIcon } from '@/components/atoms/Icons';
import { BottomSheetRefType } from '@/types/schemas/types';

type GoBackBottomSheetProps = {
  onPress: () => void;
  screenName?: string;
};

const GoBackBottomSheet = forwardRef<
  BottomSheetModalMethods,
  GoBackBottomSheetProps
>(({ onPress, screenName }, ref) => {
  const { t } = useTranslation(['loan', 'common']);
  const { gutters, layout, backgrounds, fonts } = useTheme();

  return (
    <BottomSheetContainer
      name={Modals.GO_BACK}
      ref={ref}
      enableDismissOnClose
      indicatorStyle={{ backgroundColor: '#DEEBED' }}
      snapPoints={['40%']}>
      <CombinedHeaderLayout
        actionText={t('SimulatorScreen.Go_back')}
        isLoading={false}
        handleClose={() => {
          (ref as BottomSheetRefType)?.current?.close();
        }}>
        <View style={[gutters.paddingHorizontal_16]}>
          <BaseText textAlign={'left'} style={[fonts.size_16, fonts.gray500]}>
            {screenName
              ? t('go_back_description_with_screen', { screenName })
              : t('go_back_description')}
          </BaseText>
          <View>
            <BaseButton
              label={t('common:GO_BACK')}
              onPress={() => {
                onPress();
              }}
              style={[
                layout.fullWidth,
                backgrounds.red400,
                gutters.marginTop_20,
                { alignSelf: 'center' },
              ]}
              labelStyle={[fonts.size_18]}
              withShadow
              leftIcon={<BackArrowIcon />}
            />
          </View>
        </View>
      </CombinedHeaderLayout>
    </BottomSheetContainer>
  );
});

export default GoBackBottomSheet;
