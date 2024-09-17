import React, { useCallback, useEffect, useState } from 'react';
import { Linking, View } from 'react-native';
import { useTheme } from '@/theme';
import { Pages } from '@/enums/Pages';
import { AppScreenProps } from '@/types/navigation';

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
import QuestionCard from '@/components/organism/QuestionCard';
import { useTranslation } from 'react-i18next';
import { isIOS } from '@/helpers/utils';
import NetInfo from '@react-native-community/netinfo';
import { ConnectivityService } from '@/store/localStore/connectivity/service';
import globalApplicationContext from '@/store/globalApplicationContext';

const connectivityService = new ConnectivityService(globalApplicationContext);

function HomeScreen({ navigation }: AppScreenProps<Pages.HOME_SCREEN>) {
  const { gutters, borders, backgrounds } = useTheme();
  const dispatch = useDispatch();
  const { t } = useTranslation(['home']);

  const [loanRequest, setLoanRequest] = useState<any>(null);

  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const currentLoanRequest = useSelector(getLoanRequestSelector);
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );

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

  useEffect(
    useCallback(() => {
      const unsubscribe = NetInfo.addEventListener(state => {
        if (state.isConnected && state.isInternetReachable) {
          checkServerConnection();
        } else {
          navigation.navigate(Pages.NO_NETWORK);
        }
      });

      return () => unsubscribe();
    }, []),
  );

  const checkServerConnection = async () => {
    try {
      const response = await connectivityService.checkConnectivity();
      if (!(typeof response === 'boolean')) {
        navigation.navigate(Pages.NO_NETWORK);
      }
    } catch (error) {
      navigation.navigate(Pages.NO_NETWORK);
    }
  };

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
            style={[
              gutters.marginHorizontal_20,
              gutters.marginTop_10,
              gutters.marginBottom_40,
            ]}
          />
          <View style={[gutters.marginHorizontal_20, gutters.rowGap_40]}>
            <QuestionCard
              title={t('home:try_loan_title')}
              description={t('home:try_loan_description')}
              buttonText={t('home:try_loan_button_text')}
              buttonStyle={{ width: moderateScale(165) }}
              onButtonPress={() =>
                navigation.navigate(Pages.NATIVE_LOAN_SIMULATION_SCREEN)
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
