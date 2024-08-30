import React, { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@/theme';
import { Navigator, Pages } from '@/enums/Pages';
import { ApplicationScreenProps } from '@/types/navigation';
import { Dim, moderateScale } from '@/helpers/dim';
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
import { BaseButton } from '@/components/atoms';
import { useLoginScreenLogic } from '@/hooks/useLoginScreenLogic';
import { useTranslation } from 'react-i18next';
import { UserStyledIcon } from '@/components/atoms/Icons/styled-icons/UserIcon';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Spacer } from '@/components/molecules';

function HomeScreen({ navigation }: ApplicationScreenProps<Pages.HOME_SCREEN>) {
  const { layout, gutters, borders, backgrounds, fonts } = useTheme();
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
  const { startKeyClockLogin } = useLoginScreenLogic();

  const handleLoginPress = () => {
    void startKeyClockLogin();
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
            gutters.paddingHorizontal_14,
            borders.rounded_24,
            gutters.marginBottom_24,

            {
              height:
                Dim.getFullHeight() < 700
                  ? Dim.getDimension(1300)
                  : Dim.getDimension(1100),
            },
          ]}>
          {!isUserAuthenticated && (
            <View
              style={[
                borders.rounded_20,
                layout.row,
                layout.justifyBetween,
                layout.center,
                layout.fullWidth,
                gutters.columnGap_20,
                gutters.paddingVertical_10,
                gutters.paddingLeft_0,
                gutters.marginTop_30,
                gutters.marginBottom_16,
                borders.roundedTopEnd_20,
                borders.roundedTopStart_20,
                backgrounds.primaryLight500,
              ]}>
              <View style={[layout.row, gutters.columnGap_20, layout.center]}>
                <UserStyledIcon color={undefined} size={20} />
                <View style={[{ alignSelf: 'flex-end' }]}>
                  <Text style={[fonts.textDark, fonts.bold, fonts.textLeft]}>
                    {t('already_registered')}
                  </Text>
                  <Text style={[fonts.textDark, fonts.textLeft]}>
                    {t('login_description')}
                  </Text>
                </View>
              </View>

              <BaseButton
                onPress={() => handleLoginPress()}
                label={t('login:LoginScreen.Login_btn')}
                type={'darkPrimary'}
                labelStyle={[{ color: '#C3D72D' }]}
              />
            </View>
          )}
          {isUserAuthenticated && loanRequest && (
            <View
              style={[
                gutters.marginTop_16,
                gutters.marginBottom_30,
                layout.fullWidth,
              ]}>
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

          <BestDealsSection showPagination onPress={() => {}} />
          <FeaturedSection
            onPress={(item: any) => {
              navigation.navigate(Pages.MERCHANT_DETAILS_SCREEN, {
                orgDetails: item,
              });
            }}
          />
          <MerchantGroupsSection onPress={id => handleMerchantSelected(id)} />
        </View>
        <Spacer height={moderateScale(200)} />
      </SafeAreaView>
    </BusinessProcessWrapper>
  );
}

export default HomeScreen;
