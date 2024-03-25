import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { CombinedHeaderLayout } from '@/components/template';
import { BottomSheetView, useBottomSheetModal } from '@gorhom/bottom-sheet';
import { moderateScale } from '@/helpers/dim';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';

const EnhanceLoanModal = () => {
  const { layout, gutters, common } = useTheme();
  const { dismissAll } = useBottomSheetModal();
  return (
    <BottomSheetView style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
      <CombinedHeaderLayout
        actionText={'Enhance loan amount'}
        isLoading={false}
        handleClose={dismissAll}>
        <View>
          <BaseText
            variant={TextVariant.M}
            color={'gray200'}
            textAlign={'left'}>
            Hint: You can enhance your loan now, once you visited the bank
            you’ll not be eligible to enhancement, process will take 6 hours.
          </BaseText>
          <BaseText>1. Property contract</BaseText>
          <BaseText>2. Car license</BaseText>
          <BaseText>3. Club membership ID</BaseText>
        </View>
        <BaseButton
          onPress={dismissAll} // TODO Navigate to upload doc screen
          label={'Upload documents'}
          style={[gutters.marginVertical_10]}
          width={moderateScale(133)}
          height={moderateScale(45)}
        />
      </CombinedHeaderLayout>
    </BottomSheetView>
  );
};
export default EnhanceLoanModal;
