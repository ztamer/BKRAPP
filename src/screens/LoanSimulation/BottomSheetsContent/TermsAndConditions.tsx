import React, { useEffect, useState } from 'react';
import { UserIdentityModule } from '@/store/localStore';
import RenderHtml from 'react-native-render-html';
import { useWindowDimensions } from 'react-native';
import { useTheme } from '@/theme';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { Spacer } from '@/components/molecules';
import { moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

type TermsAndConditionsProps = {
  termsAndConditions: UserIdentityModule.types.Term;
};

export default function TermsAndConditions({
  termsAndConditions,
}: TermsAndConditionsProps) {
  const { width } = useWindowDimensions();

  const { gutters } = useTheme();
  const [height, setHeight] = useState(moderateScale(0));
  const { isRTL } = useLanguageOrientation();
  // NOTE: this is due to RenderHtml component behavior not interacting to initial height passed to
  //BottomSheetScrollView, the component need to be rerendred
  useEffect(() => {
    setHeight(moderateScale(800));
  }, []);

  return (
    <BottomSheetScrollView style={[gutters.padding_20, { minHeight: height }]}>
      <RenderHtml
        contentWidth={width}
        baseStyle={{ flex: 1 }}
        source={{
          html: isRTL
            ? termsAndConditions.description.ar
            : termsAndConditions.description.en,
        }}
      />
      <Spacer height={250} />
    </BottomSheetScrollView>
  );
}
