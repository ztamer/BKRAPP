import React, { useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { CombinedHeaderLayout } from '@/components/template';
import { BottomSheetView, useBottomSheetModal } from '@gorhom/bottom-sheet';
import { moderateScale } from '@/helpers/dim';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useTranslation } from 'react-i18next';
import { TextInputField } from '@/components/atoms';

const NewAddressModal = () => {
  const { layout, gutters, common } = useTheme();
  const { dismissAll } = useBottomSheetModal();
  const { t } = useTranslation(['scanner']);
  const [street, setStreet] = useState<string>('');
  const [area, setArea] = useState<string>('');
  const [governorate, setGovernorate] = useState<string>('');

  const handleStreet = (val: string) => {
    setStreet(val);
  };

  const handleArea = (val: string) => {
    setArea(val);
  };

  const handleGovernorate = (val: string) => {
    setGovernorate(val);
  };
  return (
    <BottomSheetView style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
      <CombinedHeaderLayout
        actionText={t('New_Address_Form.formTitle')}
        isLoading={false}
        handleClose={dismissAll}>
        <View style={[gutters.rowGap_10, layout.fullWidth, gutters.padding_12]}>
          <TextInputField
            onChangeText={handleStreet}
            placeholder={t('New_Address_Form.street')}
            value={street}
          />
          <TextInputField
            onChangeText={handleArea}
            placeholder={t('New_Address_Form.area')}
            value={area}
          />
          <TextInputField
            onChangeText={handleGovernorate}
            placeholder={t('New_Address_Form.governorate')}
            value={governorate}
          />
        </View>

        <BaseButton
          onPress={dismissAll}
          label={t('New_Address_Form.save_btn')}
          style={[gutters.marginVertical_10]}
          width={moderateScale(133)}
          height={moderateScale(45)}
        />
      </CombinedHeaderLayout>
    </BottomSheetView>
  );
};
export default NewAddressModal;
