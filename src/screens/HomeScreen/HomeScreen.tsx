import React, { useEffect, useState } from 'react';
import {
  ListRenderItem,
  Text,
  TouchableOpacity,
  FlatList,
  View,
  RefreshControl,
  TransformsStyle,
} from 'react-native';
import { useTheme } from '@/theme';
import { Pages } from '@/enums/Pages';
import { ApplicationScreenProps } from '@/types/navigation';
import { moderateScale } from '@/helpers/dim';
import { BestDealsSection, LoanCard } from '@/components/organism';
import { useTranslation } from 'react-i18next';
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
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BaseText } from '@/components/atoms';
import { ArrowPointIcon } from '@/components/atoms/Icons';
import BusinessProcessWrapper from '../../components/template/BusinessProcessWrapper/BusinessProcessWrapper';
import BaseButton from '../../components/atoms/BaseButton/BaseButton';
import DescribedIllustration from '../../components/molecules/Cards/DescribedIllustration';

function HomeScreen({ navigation }: ApplicationScreenProps<Pages.HOME_SCREEN>) {
  const { fonts, layout, gutters, borders } = useTheme();
  const [universities, setUniversities] = useState<
    UniversityDataItem[] | null
  >();
  const [selectedCategory, setSelectedCategory] = useState<string>('SCHOOL');
  const { t } = useTranslation(['common', 'loan', 'login']);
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
  const renderLoanItem: ListRenderItem<Loan> = ({ item }) => (
    <LoanCard
      key={item.loanId}
      loan={item}
      handleDetails={() =>
        navigation.navigate(Pages.LOAN_DETAILS, { itemId: item.loanId })
      }
    />
  );
  const handleOnSearch = () => {
    navigation.navigate(Pages.SEARCH_SCREEN);
  };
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
  const renderFeaturedItem: ListRenderItem<MerchantCategory> = ({ item }) => (
    <DescribedIllustration
      key={item.id}
      navigateToDetails={() => setSelectedCategory(item.id)}
      descriptiveText={
        i18next.language === Languages.AR ? item.valueAR : item.valueEn
      }
    />
  );
  return (
    <BusinessProcessWrapper
      showBackButton={false}
      onSearchPress={handleOnSearch}>
      {!isUserAuthenticated && (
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
              onPress={() => {
                navigation.navigate(Pages.STARTUP_SCREEN);
              }}
              label={t('login:LoginScreen.Login_btn')}
              style={[borders.rounded_18]}
              width={moderateScale(175)}
              height={moderateScale(45)}
            />
          </View>
        </>
      )}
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
      <BaseText
        variant={TextVariant.L}
        weight={TextWeight.ExtraBold}
        textAlign={'center'}>
        {t('Featured')}
      </BaseText>
      <FlatList
        data={MerchantCategories}
        renderItem={renderFeaturedItem}
        horizontal
        keyExtractor={item => `featured-${item.id}`}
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
      <BaseText
        variant={TextVariant.L}
        weight={TextWeight.ExtraBold}
        textAlign={'center'}>
        {t('ExplorePerCategory')}
      </BaseText>
      <FlatList
        data={MerchantCategories}
        renderItem={renderCategoryItem}
        horizontal
        keyExtractor={item => `category-${item.id}`}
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
      <BaseText
        variant={TextVariant.L}
        weight={TextWeight.ExtraBold}
        textAlign={'center'}>
        {t('DidntSettle')}
      </BaseText>
      <View>
        <Text style={[fonts.textDark, fonts.size_16]}>
          Use our calculator and explore how flexible our payment plans are!
        </Text>
        <TouchableOpacity
          style={layout.row}
          onPress={() => {
            console.log(Pages.NATIVE_LOAN_SIMULATION_SCREEN);
          }}>
          <Text
            style={[
              fonts.textDark,
              fonts.size_16,
              fonts.textUnderLine,
              gutters.marginTop_5,
            ]}>
            Use loan calculator
          </Text>
          <ArrowPointIcon style={layout.rotate90Inverse as TransformsStyle} />
        </TouchableOpacity>
      </View>
    </BusinessProcessWrapper>
  );
}

export default HomeScreen;
