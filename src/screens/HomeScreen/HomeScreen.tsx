import React, { useEffect, useState } from 'react';
import {
  ListRenderItem,
  Text,
  TouchableOpacity,
  FlatList,
  View,
  RefreshControl,
} from 'react-native';
import { useTheme } from '@/theme';
import { Pages } from '@/enums/Pages';
import { ApplicationScreenProps } from '@/types/navigation';
import { SafeScreen } from '@/components/template';
import { DropDownSelectBox } from '@/components/molecules';
import { moderateScale } from '@/helpers/dim';
import {
  OrganizationCard,
  BestDealsSection,
  LoanCard,
} from '@/components/organism';
import { CATEGORY_LIST } from '@/__mocks__/home';
import { useTranslation } from 'react-i18next';
import { LogoutIcon } from '@/components/atoms/Icons';
import { useDispatch, useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import {
  selectMerchantIsLastPage,
  selectMerchantList,
  selectMerchantPage,
} from '@/store/localStore/merchantStore/selectors';
import {
  MerchantCategories,
  MerchantCategory,
  UniversityDataItem,
} from '@/types/schemas/merchant';
import i18next from 'i18next/index';
import { Languages } from '@/enums/Languages';
import { fetchUniversities } from '@/store/localStore/merchantStore/action';
import { Loans } from '@/__mocks__/loans';
import { Loan } from '@retail/rise-frontend-state-management/lib/modules/loans/types';

function HomeScreen({ navigation }: ApplicationScreenProps<Pages.HOME_SCREEN>) {
  const { fonts, layout, gutters } = useTheme();
  const [universities, setUniversities] = useState<
    UniversityDataItem[] | null
  >();
  const [selectedCategory, setSelectedCategory] = useState<string>('SCHOOL');
  const { t } = useTranslation(['common', 'loan']);
  const [refreshing, setRefreshing] = useState(false);
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const universitiesList = useSelector(selectMerchantList);
  const currentMerchantPage = useSelector(selectMerchantPage);
  const isLastPage = useSelector(selectMerchantIsLastPage);
  const loans = Loans.body.result.filter(item => item.status === 'IN_PROGRESS');
  const dispatch = useDispatch();
  const handleQuery = () => {
    void fetchUniversities(dispatch, {
      page: 0,
      size: 10,
    });
  };
  useEffect(() => {
    if (!universitiesList) {
      handleQuery();
    } else {
      setUniversities(universitiesList);
    }
  }, [universitiesList]);
  const handleEndReached = () => {
    if (universitiesList && universities && !isLastPage) {
      void fetchUniversities(dispatch, {
        page: currentMerchantPage + 1,
        size: 10,
      });
    }
  };
  const handleRefresh = () => {
    setRefreshing(true);
    handleQuery();
    setRefreshing(false);
  };
  const handleSigneInBtn = (item: UniversityDataItem) => {
    navigation.navigate(Pages.ORGANIZATION_DETAILS_SCREEN, {
      orgDetails: item,
    });
  };
  const renderItem: ListRenderItem<UniversityDataItem> = ({ item }) => (
    <OrganizationCard
      key={item.id}
      item={item}
      handleDetails={() => handleSigneInBtn(item)}
    />
  );
  const renderLoanItem: ListRenderItem<Loan> = ({ item }) => (
    <LoanCard
      key={item.loanId}
      loan={item}
      handleDetails={() =>
        navigation.navigate(Pages.LOAN_DETAILS, { itemId: item.loanId })
      }
    />
  );

  const renderCategoryItem: ListRenderItem<MerchantCategory> = ({ item }) => (
    <TouchableOpacity
      style={gutters.margin_12}
      key={item.id}
      onPress={() => setSelectedCategory(item.id)}>
      <Text
        style={[
          fonts.bold,
          fonts.size_16,
          fonts.textDisabled,
          selectedCategory === item.id && [
            fonts.textUnderLine,
            fonts.textSecondary,
          ],
        ]}>
        {i18next.language === Languages.AR ? item.valueAR : item.valueEn}
      </Text>
    </TouchableOpacity>
  );
  return (
    <SafeScreen>
      <View
        style={[
          layout.row,
          layout.justifyBetween,
          layout.center,
          gutters.marginVertical_16,
          gutters.marginHorizontal_20,
          gutters.columnGap_20,
        ]}>
        <Text style={[fonts.size_24, fonts.textLeft, fonts.bold]}>
          {t('Greeting')}
        </Text>

        {isUserAuthenticated ? (
          <TouchableOpacity
            style={[layout.selfEnd, gutters.marginHorizontal_20]}
            onPress={() => {
              dispatch(AuthModule.actions.authLogoutRequestAction());
            }}>
            <LogoutIcon
              width={moderateScale(23)}
              height={moderateScale(23)}
              style={gutters.marginTop_5}
            />
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={[layout.selfEnd, gutters.marginHorizontal_20]}
            onPress={() => {
              navigation.navigate(Pages.STARTUP_SCREEN);
            }}>
            <Text style={[fonts.size_14, fonts.textLeft, fonts.bold]}>
              {t('signup_login_btn')}
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <BestDealsSection onPress={() => console.log('press')} />
      {isUserAuthenticated && loans && loans.length && (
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
            />
          </View>
        </>
      )}
      {universities && (
        <>
          <DropDownSelectBox
            setSelected={val => console.log('selected', val)}
            data={universities.map(item => ({
              key: item.id,
              value:
                i18next.language === Languages.AR ? item.titleAR : item.name,
            }))}
            save={'key'}
            placeholder={'form_fields.category'}
            defaultOption={CATEGORY_LIST[1]}
            search={false}
            maxWidth={moderateScale(335)}
          />
          <FlatList
            data={MerchantCategories}
            renderItem={renderCategoryItem}
            horizontal
            keyExtractor={item => `category-${item.id}`}
            contentContainerStyle={[
              gutters.marginHorizontal_80,
              { height: moderateScale(80) },
            ]}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => handleRefresh()}
                colors={['#0034AF']}
                tintColor={'#0034AF'}
              />
            }
            showsVerticalScrollIndicator={false}
            onEndReached={handleEndReached}
          />
          <FlatList
            data={universities}
            renderItem={renderItem}
            keyExtractor={item => `merchant-${item.id}`}
          />
        </>
      )}
    </SafeScreen>
  );
}

export default HomeScreen;
