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
import { AlertModule } from '@/store/localStore';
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
import { AuthModule } from '@retail/rise-frontend-state-management';
import React, { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Linking, View } from 'react-native';
import { AnimatedScrollView } from 'react-native-reanimated/lib/typescript/reanimated2/component/ScrollView';
import { useDispatch, useSelector } from 'react-redux';
import useGetLoansMethods from '../LoansList/hooks/useGetLoansMethods';
import LoansListCarousel from './LoansListCarousel';
import { LoanRequest } from '@/types/schemas/loan';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { LoanCardSkeleton } from '@/components/molecules/AlertCard';
import { useMMKVBoolean } from 'react-native-mmkv';
import { StorageKeys } from '@/enums/StorageKeys';
import useBiometricAuth from '@/hooks/useBiometricAuth';
import { ErrorMessagePayload } from '@/store/localStore/alertStore/types';
import { showAlertAction } from '@/store/localStore/alertStore/action';
import { HmacSHA256 } from 'crypto-js';
import { getLocalFingerPrintChallenge } from '@/store/localStore/authLocalStore/selectors';
import * as env from '../../../env.json';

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

  const {
    triggerBiometricAuth,
    isBiometricSupported,
    isBiometricsEnrolled,
    enrolledUser,
    triggerLocalAuthentication,
    fingerPrintChallenge,
    enrolmentSecret,
    setBiometricProcessStarted,
    isBiometricProcessStarted,
    clearStartLocalAuthenticationState,
    authLoading,
    triggerCancelBiometricAuth,
  } = useBiometricAuth();

  const startLocalFingerPrint = useSelector(getLocalFingerPrintChallenge);

  const startFingerPrintLogin = () => {
    let data: ErrorMessagePayload | null = null;
    if (enrolledUser) {
      const requestData = {
        username: enrolledUser,
      };
      triggerLocalAuthentication(requestData);
    } else if (!isBiometricSupported) {
      data = {
        type: ErrorMsgTypes.Error,
        isBottomSheet: true,
        title: t('login:finger_print_alert.title'),
        message: t('login:finger_print_alert.fingerprint_not_supported'),
        bottomSheetHeight: '50%',
      };
    } else if (!isBiometricsEnrolled) {
      data = {
        type: ErrorMsgTypes.Error,
        isBottomSheet: true,
        title: t('login:finger_print_alert.title'),
        message: t('login:finger_print_alert.fingerprint_not_enrolled'),
        bottomSheetHeight: '50%',
      };
    } else {
      data = {
        type: ErrorMsgTypes.Info,
        isBottomSheet: true,
        title: t('login:finger_print_alert.title'),
        message: t('login:finger_print_alert.user_not_enrolled'),
        bottomSheetHeight: '50%',
      };
    }
    data && dispatch(showAlertAction(data));
  };

  useEffect(() => {
    if (startLocalFingerPrint) {
      startFingerPrintLogin();
    }
  }, [startLocalFingerPrint]);

  useEffect(() => {
    if (fingerPrintChallenge?.initialResponse) {
      void (async () => {
        await handleBiometrics();
      })();
    }
  }, [fingerPrintChallenge?.initialResponse]);

  const handleBiometrics = async () => {
    const result = await triggerBiometricAuth();
    if (result?.success && enrolmentSecret) {
      setBiometricProcessStarted(true);
      const hash = HmacSHA256(
        fingerPrintChallenge.initialResponse.biometricChallengeCode as string,
        enrolmentSecret,
      ).toString();
      const requestData = {
        modelVersion: env?.MODEL_VERSION,
        hmac: hash,
      };
      fingerPrintChallenge.submitChallengeAnswer(requestData);
    } else if (!result?.success && result?.error === 'user_cancel') {
      clearStartLocalAuthenticationState();
      await triggerCancelBiometricAuth();
    }
  };

  const scrollRef = useRef<AnimatedScrollView>(null);

  const loanRequest: LoanRequest | undefined = useSelector(
    getLoanRequestSelector,
  );
  const isLoanRequestLoading: boolean = useSelector(getLoaderSelector);
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );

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

      triggerGetLoansList();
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

  useEffect(() => {
    if (!authLoading && isBiometricProcessStarted) {
      setBiometricProcessStarted(false);
    }
  }, [authLoading, isBiometricProcessStarted]);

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
        {!isUserAuthenticated && !isAuthLoading && (
          <LoginCard extraStyle={[gutters.marginHorizontal_20]} />
        )}

        {isLoanRequestLoading || isLoanListLoading ? (
          <LoanCardSkeleton />
        ) : (
          <>
            {isUserAuthenticated && loanRequest && !isLoanRequestLoading && (
              <LoanCard
                key={loanRequest.id}
                loan={loanRequest}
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
          animateOnScroll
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
            withAnimation
          />
          <QuestionCard
            title={t('home:entity_not_found_title')}
            description={t('home:entity_not_found_description')}
            buttonText={t('home:entity_not_found_button_text')}
            // eslint-disable-next-line @typescript-eslint/no-misused-promises
            onButtonPress={() => Linking.openURL(`tel:${999999}`)}
            withAnimation
          />
          <Spacer height={moderateScale(120)} />
        </View>
      </View>
    </BusinessProcessWrapper>
  );
}

export default HomeScreen;
