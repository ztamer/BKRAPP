import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, View } from 'react-native';
import { useTheme } from '@/theme';
import { useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { BaseText, ImageVariant } from '@/components/atoms';
import { moderateScale } from '@/helpers/dim';
import { SafeScreen } from '@/components/template';
import { MerchantGroupsSection } from '@/components/organism';
import { Pages } from '@/enums/Pages';
import { AppScreenProps } from '@/types/navigation';
import { Spacer } from '@/components/molecules';
import { IMerchantType } from '@/types/schemas/merchant';

const MyLoansScreen = ({ navigation }: AppScreenProps<Pages.MY_LOANS>) => {
  const { t } = useTranslation(['common', 'loan']);
  const { gutters, layout, images } = useTheme();
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const handleMerchantSelected = (item: IMerchantType) => {
    navigation.navigate(Pages.MERCHANT_LIST, { merchantCategory: item });
  };
  return (
    <SafeScreen displayLogo title={t('loan:Loan_List_Title')}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={[
            layout.flex_1,
            layout.relative,
            layout.fullWidth,
            layout.fullHeight,
            layout.justifyAround,
            gutters.marginBottom_80,
            gutters.paddingHorizontal_20,
            layout.itemsCenter,
          ]}>
          <View style={[layout.center, layout.flex_1]}>
            {!isUserAuthenticated ? (
              <>
                <ImageVariant
                  source={images.underConstruction}
                  resizeMode={'contain'}
                  style={[layout.itemsCenter]}
                />
                <BaseText
                  textAlign={'center'}
                  style={{
                    fontSize: moderateScale(15),
                    color: '#565656',
                    lineHeight: moderateScale(24),
                  }}>
                  {t('common:under_construction_subtitle')}
                </BaseText>
                <Spacer height={moderateScale(10)} />

                <View
                  style={{
                    flex: 1,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}>
                  <MerchantGroupsSection
                    withTitle={false}
                    onPress={handleMerchantSelected}
                  />
                </View>
              </>
            ) : (
              <ImageVariant
                source={images.underConstruction}
                resizeMode={'contain'}
                style={[layout.z1, layout.flex_1, layout.itemsCenter]}
              />
            )}
          </View>
        </View>
      </ScrollView>
    </SafeScreen>
  );
};

export default MyLoansScreen;
