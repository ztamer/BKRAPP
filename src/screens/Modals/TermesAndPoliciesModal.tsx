import React from 'react';
import { Image, ScrollView, View } from 'react-native';
import { useTheme } from '@/theme';
import { CombinedHeaderLayout } from '@/components/template';
import { BottomSheetView, useBottomSheetModal } from '@gorhom/bottom-sheet';
import { Dim, moderateScale } from '@/helpers/dim';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import Clause from '@/components/molecules/Cards/Clause';

const clauses = [
  {
    title: 'Clause',
    descriptiveText:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra condimentum eget purus in. Consectetur eget id morbi amet amet, in. Ipsum viverra pretium tellus neque. Ullamcorper suspendisse aenean leo pharetra in sit semper et. Amet quam placerat sem.',
  },
  {
    title: 'Clause',
    descriptiveText:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra condimentum eget purus in. Consectetur eget id morbi amet amet, in. Ipsum viverra pretium tellus neque. Ullamcorper suspendisse aenean leo pharetra in sit semper et. Amet quam placerat sem.',
  },
  {
    title: 'Clause',
    descriptiveText:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Viverra condimentum eget purus in. Consectetur eget id morbi amet amet, in. Ipsum viverra pretium tellus neque. Ullamcorper suspendisse aenean leo pharetra in sit semper et. Amet quam placerat sem.',
  },
];
const TermsAndPoliciesModal = () => {
  const { layout, gutters, common, images } = useTheme();
  const { dismissAll } = useBottomSheetModal();

  return (
    <BottomSheetView style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
      <CombinedHeaderLayout
        actionText={'Terms and Agreement'}
        isLoading={false}
        handleClose={dismissAll}>
        <Image
          source={images.termsAndPolicies.terms}
          style={[
            common.roundBorder,
            gutters.marginVertical_5,
            layout.selfCenter,
            {
              width: Dim.getHorizontalDimension(108),
              height: Dim.getDimension(92),
            },
          ]}
          resizeMode={'contain'}
        />
        <ScrollView
          style={[
            gutters.paddingVertical_16,
            { maxHeight: moderateScale(410) },
          ]}>
          <View style={gutters.rowGap_10}>
            {clauses.map((clause, index) => (
              <Clause
                key={index}
                index={index + 1}
                title={clause.title}
                descriptiveText={clause.descriptiveText}
              />
            ))}
          </View>
        </ScrollView>

        <BaseButton
          onPress={dismissAll}
          label={'Confirm'}
          style={[gutters.marginVertical_10]}
          width={moderateScale(133)}
          height={moderateScale(45)}
        />
      </CombinedHeaderLayout>
    </BottomSheetView>
  );
};
export default TermsAndPoliciesModal;
