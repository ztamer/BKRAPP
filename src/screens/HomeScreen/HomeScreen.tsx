import React from 'react';
import { FlatList, ListRenderItem, View } from 'react-native';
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
import { useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { Loans } from '@/__mocks__/loans';
import { Loan } from '@retail/rise-frontend-state-management/lib/modules/loans/types';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BaseText } from '@/components/atoms';
import { ArrowLineIcon } from '@/components/atoms/Icons';
import { FEATURED } from '@/__mocks__/home';
import { BusinessProcessWrapper } from '@/components/template';
import { LabeledIcon } from '@/components/molecules';
import { IMerchantType } from '@/types/schemas/merchant';

function HomeScreen({ navigation }: ApplicationScreenProps<Pages.HOME_SCREEN>) {
  const { layout, gutters } = useTheme();
  const { t } = useTranslation(['common', 'loan', 'login']);
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const loans = Loans.body.result.filter(item => item.status === 'IN_PROGRESS');
  const renderLoanItem: ListRenderItem<Loan> = ({ item }) => (
    <LoanCard
      key={item.loanId}
      loan={item}
      handleDetails={() => {
        navigation.navigate(Navigator.LOANS, {
          screen: Pages.LOAN_DETAILS,
          params: {
            itemId: item.loanId,
          },
        });
      }}
    />
  );
  const handleMerchantSelected = (item: IMerchantType) => {
    navigation.navigate(Pages.MERCHANT_LIST, { merchantCategory: item });
  };
  return (
    <BusinessProcessWrapper>
      <GreetingSection />
      {isUserAuthenticated && (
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
    </BusinessProcessWrapper>
  );
}

export default HomeScreen;
