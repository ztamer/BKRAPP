import React, { useEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import {
  BottomSheetContainer,
  BusinessProcessWrapper,
} from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { ApplicationScreenProps } from '@/types/navigation';
import { BaseText, ImageVariant } from '@/components/atoms';
import { Modals, Pages } from '@/enums/Pages';
import { CURRENCY } from '@/enums/Currencies';
import { toNumber } from 'lodash';
import { useLoginScreenLogic } from '@/hooks/useLoginScreenLogic';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { EnhanceLoanModal } from '@/screens/Modals';
import { useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';

const EmptyViewComponent = () => <View />;

const LoanValidationScreen = ({
  navigation,
  route,
}: ApplicationScreenProps<Pages.LOAN_VALIDATION_SCREEN>) => {
  const { common, layout, gutters, images, borders } = useTheme();
  const [requestedAmount, setRequestedAmount] = useState<number>(
    toNumber('300.000'),
  );
  const { openLink } = useLoginScreenLogic();
  const enhanceLoanModalRef = useRef<BottomSheetModal>(null);

  const handleButtonPress = () => {
    navigation.navigate(Pages.HOME_SCREEN);
  };
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const handleNavigateToLogin = () => {
    if (isUserAuthenticated) {
      navigation.navigate(Pages.HOME_SCREEN);
    } else {
      void openLink();
    }
  };
  const handleEnhanceLoanBtn = () => {
    enhanceLoanModalRef?.current?.present();
  };

  const reqAmount: string = route.params?.requestedAmount || '300.000';

  useEffect(() => {
    if (reqAmount) {
      setRequestedAmount(toNumber(reqAmount));
    }
  }, [reqAmount]);

  return (
    <BusinessProcessWrapper showLanguageButton={false} showBackButton={false}>
      <View style={[layout.colVCenter, layout.fullWidth]}>
        <ImageVariant
          source={images.simulator.congrats}
          style={layout.itemsCenter}
        />
        <BaseText variant={TextVariant.H2} weight={TextWeight.Bold}>
          Congratulations! You have been approved for a loan of
          {`${requestedAmount.toString()} ${CURRENCY.EGP}`}!
        </BaseText>
        <View style={[gutters.marginVertical_16, gutters.rowGap_10]}>
          <BaseText variant={TextVariant.M} textAlign={'left'}>
            Please visit the nearest FAB branch within 30 days with the
            following documents:
          </BaseText>
          <BaseText variant={TextVariant.M} textAlign={'left'}>
            Valid National ID
          </BaseText>
          <BaseText variant={TextVariant.M} textAlign={'left'}>
            Student registration document
          </BaseText>
        </View>
        <View style={[gutters.paddingVertical_16, common.divider]}>
          <BaseButton
            onPress={handleNavigateToLogin}
            label={'Done'}
            style={[gutters.marginVertical_5, borders.rounded_20]}
            width={moderateScale(330)}
            height={moderateScale(48)}
          />
          <BaseButton
            onPress={handleButtonPress}
            label={'Find your nearest branch'}
            style={[gutters.marginVertical_5, borders.rounded_20]}
            width={moderateScale(330)}
            height={moderateScale(48)}
          />
        </View>
      </View>
      <BaseText
        variant={TextVariant.M}
        textAlign={'center'}
        style={[gutters.marginVertical_10, gutters.marginTop_16]}>
        Didn t get the full loan amount you wanted?
      </BaseText>
      <BaseButton
        light
        onPress={handleEnhanceLoanBtn}
        label={'Enhance loan amount'}
        style={[
          gutters.marginVertical_5,
          borders.rounded_20,
          gutters.marginBottom_20,
        ]}
        width={moderateScale(330)}
        height={moderateScale(48)}
      />
      <BottomSheetContainer
        name={Modals.ENHANCE_LOAN_MODAL}
        ref={enhanceLoanModalRef}
        handleComponent={EmptyViewComponent}
        enableDismissOnClose
        onDismiss={() => console.log('setInitialRoute(undefined)')}
        snapPoints={['50%']}>
        <EnhanceLoanModal />
      </BottomSheetContainer>
    </BusinessProcessWrapper>
  );
};
export default LoanValidationScreen;
