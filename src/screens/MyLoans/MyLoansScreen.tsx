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
import { UserLoansScreenProps } from '@/types/navigation';
import { Spacer } from '@/components/molecules';

const MyLoansScreen = ({
  navigation,
}: UserLoansScreenProps<Pages.MY_LOANS>) => {
  const { t } = useTranslation('common');
  const { gutters, layout, images, fonts } = useTheme();
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const handleMerchantSelected = item => {
    navigation.navigate('Home', {
      screen: Pages.MERCHANT_LIST,
      params: { merchantCategory: item },
    });
  };
  return (
    <SafeScreen title={'My loans'} style={{ position: 'relative' }}>
      <View
        testID={'brand-img-wrapper'}
        style={{
          height: 24,
          width: 100,
          position: 'absolute',
          left: 15,
          top: -45,
        }}>
        <ImageVariant
          testID={'brand-img'}
          style={[layout.fullHeight, layout.fullWidth]}
          source={images.completeLogo}
          sourceDark={images.completeLogo}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View
          style={[
            layout.flex_1,
            layout.relative,
            layout.fullWidth,
            layout.fullHeight,
            layout.justifyAround,
            gutters.marginBottom_80,
            gutters.paddingHorizontal_14,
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
                  style={[
                    fonts.bold,
                    {
                      fontSize: moderateScale(24),
                      marginBottom: moderateScale(7),
                    },
                  ]}>
                  No active loans currently
                </BaseText>
                <BaseText
                  textAlign={'center'}
                  style={{ fontSize: moderateScale(15), color: '#565656' }}>
                  {t('under_construction_subtitle')}
                </BaseText>
                <Spacer height={moderateScale(15)} />

                <MerchantGroupsSection
                  withTitle={false}
                  onPress={handleMerchantSelected}
                />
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
