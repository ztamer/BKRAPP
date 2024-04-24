import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { Navigator, Pages } from '@/enums/Pages';
import { ApplicationScreenProps } from '@/types/navigation';
import { moderateScale } from '@/helpers/dim';
import {
  BestDealsSection,
  FeaturedSection,
  GreetingSection,
  LoanCard,
  MerchantGroupsSection,
} from '@/components/organism';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BaseText } from '@/components/atoms';
import { ArrowLineIcon } from '@/components/atoms/Icons';
import { FEATURED } from '@/__mocks__/home';
import { BusinessProcessWrapper } from '@/components/template';
import { LabeledIcon } from '@/components/molecules';
import { IMerchantType } from '@/types/schemas/merchant';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { getLoanRequestsListAction } from '@/store/localStore/loanStore/action';
import { CurrentUser } from '@/types/schemas/types';

function HomeScreen({ navigation }: ApplicationScreenProps<Pages.HOME_SCREEN>) {
  const { layout, gutters } = useTheme();
  const { t } = useTranslation(['common', 'loan', 'login']);
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const [loanRequest, setLoanRequest] = useState<any>(null);
  const currentLoanRequest = useSelector(getLoanRequestSelector);
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );
  const dispatch = useDispatch();
  useEffect(() => {
    if (
      isUserAuthenticated &&
      currentUser &&
      currentUser.userApp?.user?.identityNumber
    ) {
      if (!currentLoanRequest) {
        dispatch(
          getLoanRequestsListAction({
            nid: currentUser.userApp.user.identityNumber,
          }),
        );
      } else {
        setLoanRequest(currentLoanRequest);
      }
    }
  }, [currentLoanRequest, currentUser, isUserAuthenticated]);
  const handleMerchantSelected = (item: IMerchantType) => {
    navigation.navigate(Pages.MERCHANT_LIST, { merchantCategory: item });
  };
  return (
    <BusinessProcessWrapper
      onNotificationPress={() =>
        navigation.navigate(Pages.NOTIFICATION_SCREEN)
      }>
      <GreetingSection />
      {isUserAuthenticated && loanRequest && (
        <View style={[gutters.marginVertical_16, layout.fullWidth]}>
          <LoanCard
            cardHeight={moderateScale(145)}
            key={loanRequest.id}
            loan={loanRequest}
            handleDetails={() => {
              navigation.navigate(Navigator.LOANS, {
                screen: Pages.LOAN_REQUEST_DETAILS,
                params: {
                  item: loanRequest,
                },
              });
            }}
          />
        </View>
      )}
      <BestDealsSection onPress={() => console.log('press')} />
      <FeaturedSection
        data={FEATURED}
        onPress={id => {
          console.log('selected featured --', id);
        }}
      />
      <MerchantGroupsSection onPress={id => handleMerchantSelected(id)} />
      <View
        style={[
          gutters.marginVertical_10,
          gutters.rowGap_10,
          layout.itemsStart,
        ]}>
        <BaseText
          variant={TextVariant.H2}
          weight={TextWeight.Bold}
          textAlign={'left'}>
          {t('DidntSettle')}
        </BaseText>
        <BaseText variant={TextVariant.M}>
          Use our calculator and explore how flexible our payment plans are!
        </BaseText>
        <LabeledIcon
          rightIcon={
            <ArrowLineIcon
              width={moderateScale(20)}
              height={moderateScale(20)}
            />
          }
          underlineLabel
          label={'Use loan calculator'}
          onPress={() => {
            navigation.navigate(Navigator.SIMULATOR, {
              screen: Pages.NATIVE_LOAN_SIMULATION_SCREEN,
            });
          }}
        />
      </View>
      <View
        style={[
          gutters.marginVertical_10,
          gutters.marginBottom_40,
          gutters.rowGap_10,
          layout.itemsStart,
        ]}>
        <BaseText
          variant={TextVariant.H2}
          weight={TextWeight.Bold}
          textAlign={'left'}>
          Didn t find what you re looking for?
        </BaseText>
        <BaseText variant={TextVariant.M}>
          Contact us and we can manage to make it work for the school you want
        </BaseText>
        <LabeledIcon
          rightIcon={
            <ArrowLineIcon
              width={moderateScale(20)}
              height={moderateScale(20)}
            />
          }
          underlineLabel
          label={'Contact customer service'}
          onPress={() => {}}
        />
      </View>
    </BusinessProcessWrapper>
  );
}

export default HomeScreen;
