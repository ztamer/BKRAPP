import React from 'react';
import { UserIdentityModule } from '@/store/localStore';
import RenderHtml from 'react-native-render-html';
import { Dimensions, useWindowDimensions } from 'react-native';
import { useTheme } from '@/theme';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';

type TermsAndConditionsProps = {
  termsAndConditions: UserIdentityModule.types.Term;
};

export default function TermsAndConditions({
  termsAndConditions,
}: TermsAndConditionsProps) {
  const { width } = useWindowDimensions();

  const { gutters } = useTheme();

  return (
    <BottomSheetScrollView
      style={[
        {
          minHeight: Dimensions.get('window').height,
        },
        gutters.padding_20,
      ]}>
      <RenderHtml
        contentWidth={width}
        source={{ html: termsAndConditions.description.en }}
      />
    </BottomSheetScrollView>
  );
}
