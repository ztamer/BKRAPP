import { Navigator, Pages } from '@/enums/Pages';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import React, { useEffect, useRef } from 'react';
import { BackHandler, Linking, Platform, View } from 'react-native';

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
import { useNetworkConnectivity } from '@/hooks/useNetworkConnectivity';
import { getLoanRequestsListAction } from '@/store/localStore/loanStore/action';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { IMerchantType } from '@/types/schemas/merchant';
import { CurrentUser } from '@/types/schemas/types';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import useGetLoansMethods from '../LoansList/hooks/useGetLoansMethods';
import LoansListCarousel from './LoansListCarousel';
import { useIsFocused } from '@react-navigation/native';
import { Spacer } from '@/components/molecules';
import { AnimatedScrollView } from 'react-native-reanimated/lib/typescript/reanimated2/component/ScrollView';

function HomeScreen({ navigation, route }: AppScreenProps<Pages.HOME_SCREEN>) {
  const { gutters, borders, backgrounds } = useTheme();
  const dispatch = useDispatch();
  const { t } = useTranslation(['home']);
  const isFocused = useIsFocused();

  const scrollRef = useRef<AnimatedScrollView>(null);

  useNetworkConnectivity();
  const { activeLoans } = useGetLoansMethods();

  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const loanRequest = useSelector(getLoanRequestSelector);
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );

  useEffect(() => {
    if (Platform.OS === 'android' && route.name === Pages.HOME_SCREEN) {
      BackHandler.addEventListener('hardwareBackPress', () => {
        return true;
      });
    }

    return () => {
      if (Platform.OS === 'android' && route.name === Pages.HOME_SCREEN) {
        BackHandler.removeEventListener('hardwareBackPress', () => {
          return true;
        });
      }
    };
  }, [navigation, route.name]);

  useEffect(() => {
    if (
      isUserAuthenticated &&
      currentUser?.userApp?.user?.identityNumber &&
      isFocused
    ) {
      dispatch(
        getLoanRequestsListAction({
          nid: currentUser.userApp.user.identityNumber,
        }),
      );
    }
  }, [currentUser, isUserAuthenticated, isFocused]);

  useEffect(() => {
    if (isUserAuthenticated && loanRequest) {
      scrollRef.current?.scrollTo({
        y: 0,
        animated: true,
      });
    }
  }, [isUserAuthenticated, loanRequest]);

  const handleMerchantSelected = (item: IMerchantType) => {
    navigation.navigate(Pages.MERCHANT_LIST, { merchantCategory: item });
  };
  return (
    <BusinessProcessWrapper
      ref={scrollRef}
      isHomeScreen
      withGreeting
      showSearchBtn>
      <View
        style={[
          backgrounds.base,
          borders.rounded_24,
          gutters.marginBottom_24,
          gutters.paddingVertical_20,
          gutters.rowGap_20,
        ]}>
        {!isUserAuthenticated && (
          <LoginCard extraStyle={[gutters.marginHorizontal_20]} />
        )}
        <View>
          {isUserAuthenticated && loanRequest && (
            <LoanCard
              key={loanRequest.id}
              loan={loanRequest}
              customStyle={[
                gutters.marginHorizontal_20,
                gutters.marginBottom_20,
              ]}
            />
          )}
          {isUserAuthenticated && !!activeLoans?.length && (
            <LoansListCarousel
              onPressViewDetails={() => {
                navigation.navigate(Navigator.LOANS, {
                  initial: false,
                  screen: Pages.LOAN_DETAILS,
                });
              }}
            />
          )}
          <BestDealsSection
            showPagination
            onPress={() => {}}
            style={
              activeLoans?.length === 0 || !isUserAuthenticated
                ? [gutters.negative_marginTop_10]
                : undefined
            }
          />
        </View>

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
          <Spacer height={moderateScale(120)} />
        </View>
      </View>
    </BusinessProcessWrapper>
  );
}

export default HomeScreen;
