import { Navigator, Pages } from '@/enums/Pages';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import React, { useEffect, useState } from 'react';
import { Linking, View } from 'react-native';

import { Spacer } from '@/components/molecules';
import LoginCard from '@/components/molecules/LoginCard';
import {
  BestDealsSection,
  FeaturedSection,
  LoanCard,
  MerchantGroupsSection,
} from '@/components/organism';
import QuestionCard from '@/components/organism/QuestionCard';
import { BusinessProcessWrapper } from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import { isIOS } from '@/helpers/utils';
import { useNetworkConnectivity } from '@/hooks/useNetworkConnectivity';
import { getLoanRequestsListAction } from '@/store/localStore/loanStore/action';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { IMerchantType } from '@/types/schemas/merchant';
import { CurrentUser } from '@/types/schemas/types';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { useTranslation } from 'react-i18next';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useDispatch, useSelector } from 'react-redux';
import useGetLoansMethods from '../LoansList/hooks/useGetLoansMethods';
import LoansListCarousel from './LoansListCarousel';
import { LoanStatusEnum } from '@/hooks/useLoanAlertProps';

function HomeScreen({ navigation }: AppScreenProps<Pages.HOME_SCREEN>) {
  const { gutters, borders, backgrounds } = useTheme();
  const dispatch = useDispatch();
  const { t } = useTranslation(['home']);
  useNetworkConnectivity();
  const { activeLoans } = useGetLoansMethods();

  const [loanRequest, setLoanRequest] = useState<any>(null);

  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const currentLoanRequest = useSelector(getLoanRequestSelector);
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );

  useEffect(() => {
    navigation.navigate(Pages.LOAN_ONBOARDING_REQUEST_DETAILS, {
      type: LoanStatusEnum.ASSESSMENT_PRE_APPROVED_AMOUNT_CALCULATION,
    });
  }, []);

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
    <BusinessProcessWrapper isHomeScreen withGreeting showSearchBtn>
      <SafeAreaView>
        <View
          style={[
            backgrounds.base,
            borders.rounded_24,
            gutters.marginBottom_24,
            gutters.paddingVertical_14,
            gutters.rowGap_20,
          ]}>
          {!isUserAuthenticated && (
            <LoginCard
              extraStyle={[gutters.marginHorizontal_20, { marginBottom: 8 }]}
            />
          )}
          {isUserAuthenticated && loanRequest && (
            <LoanCard
              key={loanRequest.id}
              loan={loanRequest}
              customStyle={[gutters.marginHorizontal_20]}
            />
          )}
          {isUserAuthenticated && activeLoans?.length && (
            <LoansListCarousel
              onPressViewDetails={() => {
                navigation.navigate(Navigator.LOANS, {
                  screen: Pages.LOAN_DETAILS,
                });
              }}
            />
          )}

          <BestDealsSection showPagination onPress={() => {}} />
          <FeaturedSection
            style={[gutters.marginHorizontal_20]}
            onPress={(item: any) => {
              navigation.navigate(Pages.MERCHANT_DETAILS_SCREEN, {
                orgDetails: item,
              });
            }}
          />
          <MerchantGroupsSection
            onPress={id => handleMerchantSelected(id)}
            style={[gutters.marginHorizontal_20]}
          />
          <View style={[gutters.marginHorizontal_20, gutters.rowGap_20]}>
            <QuestionCard
              title={t('home:try_loan_title')}
              description={t('home:try_loan_description')}
              buttonText={t('home:try_loan_button_text')}
              buttonStyle={{ width: moderateScale(165) }}
              onButtonPress={() =>
                navigation.navigate(Navigator.SIMULATOR, {
                  screen: Pages.NATIVE_LOAN_SIMULATION_SCREEN,
                })
              }
            />
            <QuestionCard
              title={t('home:entity_not_found_title')}
              description={t('home:entity_not_found_description')}
              buttonText={t('home:entity_not_found_button_text')}
              // eslint-disable-next-line @typescript-eslint/no-misused-promises
              onButtonPress={() => Linking.openURL(`tel:${999999}`)}
            />
          </View>
        </View>
        <Spacer height={moderateScale(isIOS ? 110 : 200)} />
      </SafeAreaView>
    </BusinessProcessWrapper>
  );
}

export default HomeScreen;
