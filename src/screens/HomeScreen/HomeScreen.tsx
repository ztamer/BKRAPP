import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { Navigator, Pages } from '@/enums/Pages';
import { ApplicationScreenProps } from '@/types/navigation';
import { moderateScale } from '@/helpers/dim';
import {
  BestDealsSection,
  FeaturedSection,
  LoanCard,
  MerchantGroupsSection,
} from '@/components/organism';
import { useDispatch, useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { BusinessProcessWrapper } from '@/components/template';
import { IMerchantType } from '@/types/schemas/merchant';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { getLoanRequestsListAction } from '@/store/localStore/loanStore/action';
import { CurrentUser } from '@/types/schemas/types';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Spacer } from '@/components/molecules';
import LoginCard from '@/components/molecules/LoginCard';

function HomeScreen({ navigation }: ApplicationScreenProps<Pages.HOME_SCREEN>) {
  const { gutters, borders, backgrounds } = useTheme();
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
      onNotificationPress={() => navigation.navigate(Pages.NOTIFICATION_SCREEN)}
      onSearchPress={() => navigation.navigate(Pages.SEARCH_SCREEN)}
      isHomeScreen>
      <SafeAreaView>
        <View
          style={[
            backgrounds.base,
            borders.rounded_24,
            gutters.marginBottom_24,
            gutters.paddingVertical_14,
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
              style={[gutters.marginHorizontal_20]}
              handleDetails={() => {
                navigation.navigate(Navigator.LOANS, {
                  screen: Pages.LOAN_REQUEST_DETAILS,
                  params: {
                    item: loanRequest,
                  },
                });
              }}
            />
          )}

          <BestDealsSection
            style={[gutters.marginBottom_30]}
            showPagination
            onPress={() => {}}
          />
          <FeaturedSection
            style={[gutters.marginHorizontal_20, gutters.marginBottom_20]}
            onPress={(item: any) => {
              navigation.navigate(Pages.MERCHANT_DETAILS_SCREEN, {
                orgDetails: item,
              });
            }}
          />
          <MerchantGroupsSection
            onPress={id => handleMerchantSelected(id)}
            style={[gutters.marginHorizontal_20, gutters.marginTop_10]}
          />
        </View>
        <Spacer height={moderateScale(200)} />
      </SafeAreaView>
    </BusinessProcessWrapper>
  );
}

export default HomeScreen;
