import React from 'react';
import {
  ListRenderItem,
  Text,
  TouchableOpacity,
  FlatList,
  View,
} from 'react-native';
import { useTheme } from '@/theme';
import { Pages } from '@/enums/Pages';
import { ApplicationScreenProps } from '@/types/navigation';
import { moderateScale } from '@/helpers/dim';
import {
  BestDealsSection,
  FeaturedSection,
  LoanCard,
  MerchantGroupsSection,
} from '@/components/organism';
import { useTranslation } from 'react-i18next';
import { useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { Loans } from '@/__mocks__/loans';
import { Loan } from '@retail/rise-frontend-state-management/lib/modules/loans/types';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BaseButton, BaseText } from '@/components/atoms';
import { ArrowLineIcon } from '@/components/atoms/Icons';
import { useLoginScreenLogic } from '@/hooks/useLoginScreenLogic';
import { FEATURED } from '@/__mocks__/home';
import { BusinessProcessWrapper } from '@/components/template';

function HomeScreen({ navigation }: ApplicationScreenProps<Pages.HOME_SCREEN>) {
  const { fonts, layout, gutters, borders } = useTheme();
  const { t } = useTranslation(['common', 'loan', 'login']);
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const loans = Loans.body.result.filter(item => item.status === 'IN_PROGRESS');
  const renderLoanItem: ListRenderItem<Loan> = ({ item }) => (
    <LoanCard
      key={item.loanId}
      loan={item}
      handleDetails={() =>
        navigation.navigate(Pages.LOAN_DETAILS, { itemId: item.loanId })
      }
    />
  );
  const { openLink } = useLoginScreenLogic();
  const handleLoginPress = () => {
    void openLink();
  };
  const handleMerchantSelected = (id: string) => {
    navigation.navigate(Pages.MERCHANT_LIST, { merchantCategory: id });
  };
  return (
    <BusinessProcessWrapper>
      {!isUserAuthenticated ? (
        <>
          <Text style={[fonts.textDark, gutters.margin_14]}>
            <Text style={[fonts.size_16, fonts.textLeft, fonts.bold]}>
              {t('Greeting')}
            </Text>
            {t('App_Description')}
          </Text>
          <View
            style={[
              layout.row,
              layout.justifyBetween,
              layout.center,
              gutters.marginVertical_16,
              gutters.columnGap_20,
            ]}>
            <Text
              style={[
                fonts.textDark,
                fonts.textLeft,
                { width: moderateScale(150) },
              ]}>
              {t('already_registered')}
            </Text>
            <BaseButton
              onPress={() => handleLoginPress()}
              label={t('login:LoginScreen.Login_btn')}
              style={[borders.rounded_18]}
              light
              width={moderateScale(175)}
              height={moderateScale(45)}
            />
          </View>
        </>
      ) : (
        <>
          <View
            style={[
              layout.row,
              layout.justifyBetween,
              layout.fullWidth,
              gutters.marginVertical_5,
              gutters.paddingHorizontal_20,
              gutters.columnGap_80,
            ]}>
            <Text style={[fonts.bold, fonts.size_16]}>
              {t('loan:SimulatorScreen.Title')}
            </Text>
            <TouchableOpacity
              onPress={() => navigation.navigate(Pages.LOANS_LIST)}>
              <Text style={[fonts.bold, fonts.size_16]}>{t('All')}</Text>
            </TouchableOpacity>
          </View>
          <View style={[{ height: moderateScale(160) }, layout.fullWidth]}>
            <FlatList
              data={loans}
              renderItem={renderLoanItem}
              horizontal
              keyExtractor={item => `loan-pending-${item.loanId}`}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
            />
          </View>
        </>
      )}
      <BestDealsSection onPress={() => console.log('press')} />
      <FeaturedSection
        data={FEATURED}
        onPress={id => {
          console.log('selected featured --', id);
        }}
      />
      <MerchantGroupsSection onPress={id => handleMerchantSelected(id)} />
      <View style={[gutters.marginVertical_10, gutters.rowGap_10]}>
        <BaseText
          variant={TextVariant.H2}
          weight={TextWeight.Bold}
          textAlign={'left'}>
          {t('DidntSettle')}
        </BaseText>
        <Text style={fonts.textPrimary}>
          Use our calculator and explore how flexible our payment plans are!
        </Text>
        <TouchableOpacity
          style={[layout.row, gutters.columnGap_10]}
          onPress={() => {
            console.log(Pages.NATIVE_LOAN_SIMULATION_SCREEN);
          }}>
          <Text style={[fonts.textPrimary, fonts.textUnderLine]}>
            Use loan calculator
          </Text>

          <ArrowLineIcon />
        </TouchableOpacity>
      </View>
    </BusinessProcessWrapper>
  );
}

export default HomeScreen;
