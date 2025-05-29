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
import { ErrorMsgTypes } from '@/enums/CustomToast';
import { Navigator, Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import { useNetworkConnectivity } from '@/hooks/useNetworkConnectivity';
import { AlertModule, AuthModule } from '@/store/localStore';
import { getLoanRequestsListAction } from '@/store/localStore/loanStore/action';
import {
  getLoanRequestSelector,
  getLoaderSelector,
} from '@/store/localStore/loanStore/selectors';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { IMerchantType } from '@/types/schemas/merchant';
import { CurrentUser } from '@/types/schemas/types';
import { useIsFocused } from '@react-navigation/native';
import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Linking, RefreshControl, View } from 'react-native';
import { AnimatedScrollView } from 'react-native-reanimated/lib/typescript/reanimated2/component/ScrollView';
import { useDispatch, useSelector } from 'react-redux';
import useGetLoansMethods from '../LoansList/hooks/useGetLoansMethods';
import LoansListCarousel from './LoansListCarousel';
import { LoanRequest } from '@/types/schemas/loan';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { LoanCardSkeleton } from '@/components/molecules/AlertCard';
import { useMMKVBoolean } from 'react-native-mmkv';
import { StorageKeys } from '@/enums/StorageKeys';
import useHandleBiometrics from '@/hooks/useHandleBiometrics';
import { getOffersAction } from '@/store/localStore/lookups/action';
import { getFeaturedAction } from '@/store/localStore/merchantStore/action';
import useBackgroundAuth from '@/hooks/useBackgroundAuth';
import RequestLoanCard from '@/components/organism/RequestALoan/RequestLoanCard';
import LottieSplashScreen from 'react-native-lottie-splash-screen';

function HomeScreen({ navigation }: AppScreenProps<Pages.HOME_SCREEN>) {
  const { t } = useTranslation(['home', 'login']);
  const { gutters, borders, backgrounds } = useTheme();
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const [, setIsLoggedIn] = useMMKVBoolean(StorageKeys.IS_LOGGED_IN);
  const { loansList, isLoanListLoading, triggerGetLoansList } =
    useGetLoansMethods();
  const { isUserAuthenticated, isAuthLoading } = useCurrentUser();
  useNetworkConnectivity();
  useHandleBiometrics();
  useBackgroundAuth(true);

  const scrollRef = useRef<AnimatedScrollView>(null);

  const activeLoanRequest: LoanRequest | undefined = useSelector(
    getLoanRequestSelector,
  );
  const isActiveLoanRequestLoading: boolean = useSelector(getLoaderSelector);
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );

  useEffect(() => {
    LottieSplashScreen.hide();
  }, []);

  useEffect(() => {
    if (
      isUserAuthenticated &&
      currentUser?.userApp?.user?.identityNumber &&
      isFocused
    ) {
      triggerGetActiveLoansRequest(currentUser?.userApp?.user?.identityNumber);
      triggerGetLoansList();
    }
  }, [currentUser, isUserAuthenticated, isFocused]);

  useEffect(() => {
    if (isUserAuthenticated && activeLoanRequest) {
      scrollRef.current?.scrollTo({
        y: 0,
        animated: true,
      });
    }
  }, [isUserAuthenticated, activeLoanRequest]);

  useEffect(() => {
    if (currentUser && 'error' in currentUser) {
      dispatch(
        AlertModule.actions.showAlertAction({
          type: ErrorMsgTypes.Error,
          message: t('login:errors.unknown'),
          isBottomSheet: true,
          duration: 3000,
        }),
      );

      setIsLoggedIn(false);
    }
  }, [currentUser]);

  const handleMerchantSelected = (item: IMerchantType) => {
    navigation.navigate(Pages.MERCHANT_LIST, { merchantCategory: item });
  };

  const triggerGetActiveLoansRequest = (nid: string) => {
    dispatch(
      getLoanRequestsListAction({
        nid,
      }),
    );
  };

  return (
    <BusinessProcessWrapper
      ref={scrollRef}
      isHomeScreen
      withGreeting
      showSearchBtn
      refreshControl={
        <RefreshControl
          refreshing={isActiveLoanRequestLoading}
          onRefresh={() => {
            if (
              isUserAuthenticated &&
              currentUser?.userApp?.user?.identityNumber
            ) {
              triggerGetActiveLoansRequest(
                currentUser?.userApp?.user?.identityNumber,
              );
              dispatch(getOffersAction());
              dispatch(getFeaturedAction({ pageable: false }));
            } else {
              dispatch(getOffersAction());
              dispatch(getFeaturedAction({ pageable: false }));
            }
          }}
        />
      }>
      <View
        style={[
          backgrounds.base,
          borders.rounded_24,
          gutters.marginBottom_24,
          gutters.paddingVertical_20,
          gutters.rowGap_20,
        ]}>
        {!isUserAuthenticated && !isAuthLoading && <RequestLoanCard />}
        {!isUserAuthenticated && !isAuthLoading && (
          <LoginCard extraStyle={[gutters.marginHorizontal_20]} />
        )}

        {isActiveLoanRequestLoading || isLoanListLoading ? (
          <LoanCardSkeleton />
        ) : (
          <>
            {isUserAuthenticated &&
              activeLoanRequest &&
              !isActiveLoanRequestLoading && (
                <LoanCard
                  key={activeLoanRequest.id}
                  loan={activeLoanRequest}
                  customStyle={[gutters.marginHorizontal_20]}
                />
              )}
            {isUserAuthenticated &&
              !!loansList?.length &&
              !isLoanListLoading && (
                <LoansListCarousel
                  onPressViewDetails={() => {
                    navigation.navigate(Navigator.LOANS, {
                      initial: false,
                      screen: Pages.LOAN_DETAILS,
                    });
                  }}
                />
              )}
          </>
        )}

        <BestDealsSection
          exploreMoreBtn={false}
          showPagination
          onPress={() => {}}
        />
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
          animateOnScroll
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
            withAnimation
          />
          <QuestionCard
            title={t('home:entity_not_found_title')}
            description={t('home:entity_not_found_description')}
            buttonText={t('home:entity_not_found_button_text')}
            // eslint-disable-next-line @typescript-eslint/no-misused-promises
            onButtonPress={() => Linking.openURL(`tel:${17317}`)}
            withAnimation
          />
          <Spacer height={moderateScale(120)} />
        </View>
      </View>
    </BusinessProcessWrapper>
  );
}

export default HomeScreen;
