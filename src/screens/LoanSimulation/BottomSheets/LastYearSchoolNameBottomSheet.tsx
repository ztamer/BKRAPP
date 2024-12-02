'use no memo';

import { BottomSheetContainer } from '@/components/template';
import { Modals } from '@/enums/Pages';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { forwardRef, memo } from 'react';
import { useTheme } from '@/theme';
import BaseText, { TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { moderateScale } from '@/helpers/dim';
import { CloseIcon } from '@/components/atoms/Icons';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import SelectLastYearSchoolName from '../BottomSheetsContent/SelectLastYearSchoolName';
import { BottomSheetRefType } from '@/types/schemas/types';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

type LastYearSchoolNameBottomSheetProps = {
  options: Array<{ value: string; key: number }>;
  onChange: (value: { en: string; ar: string }) => void;
  defaultValue?: string;
};

const LastYearSchoolNameBottomSheet = forwardRef<
  BottomSheetModalMethods,
  LastYearSchoolNameBottomSheetProps
>((props, ref) => {
  const { gutters, layout, common } = useTheme();
  const { t } = useTranslation(['merchant']);
  const { isRTL } = useLanguageOrientation();

  return (
    <BottomSheetContainer
      name={Modals.LAST_YEAR_SCHOOL_NAME}
      ref={ref}
      enableDismissOnClose
      onDismiss={() => (ref as BottomSheetRefType)?.current?.close()}
      snapPoints={['62%']}>
      <View
        style={[
          gutters.paddingHorizontal_20,
          layout.row,
          layout.justifyBetween,
          isRTL ? layout.rowReverse : null,
        ]}>
        <BaseText
          weight={TextWeight.Bold}
          textAlign={'left'}
          style={[{ fontSize: moderateScale(20) }]}>
          {t('select_last_year_school')}
        </BaseText>
        <View style={[{ alignSelf: 'center' }]}>
          <CloseIcon
            height={moderateScale(20)}
            width={moderateScale(20)}
            onPress={() => (ref as BottomSheetRefType)?.current?.close()}
            style={[layout.center]}
          />
        </View>
      </View>
      <BottomSheetScrollView style={[common.roundTopBox20, layout.flex_1]}>
        <SelectLastYearSchoolName {...props} />
      </BottomSheetScrollView>
    </BottomSheetContainer>
  );
});

export default memo(
  LastYearSchoolNameBottomSheet,
  (prev, curr) =>
    prev.defaultValue === curr.defaultValue &&
    JSON.stringify(prev.options) === JSON.stringify(curr.options),
);
