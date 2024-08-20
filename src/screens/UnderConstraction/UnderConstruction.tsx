import React from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@/theme';
import { useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useLoginScreenLogic } from '@/hooks/useLoginScreenLogic';

const UnderConstruction = () => {
  const { t } = useTranslation('common');
  const { gutters, layout, images } = useTheme();
  const { startKeyClockLogin } = useLoginScreenLogic();
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  return (
    <ScrollView
      style={layout.flex_1}
      contentContainerStyle={[
        layout.fullWidth,
        layout.fullHeight,
        layout.colCenter,
        layout.justifyBetween,
      ]}>
      <View
        style={[
          layout.flex_1,
          layout.relative,
          layout.fullWidth,
          layout.fullHeight,
          layout.justifyAround,
          layout.itemsCenter,
        ]}>
        <View style={[layout.center, layout.flex_1]}>
          {!isUserAuthenticated ? (
            <>
              <ImageVariant
                source={images.accessDenied}
                resizeMode={'contain'}
                style={[layout.itemsCenter]}
              />
              <TouchableOpacity
                onPress={() => {
                  void startKeyClockLogin();
                }}
                style={gutters.padding_20}>
                <BaseText
                  variant={TextVariant.L}
                  weight={TextWeight.Bold}
                  color={'red500'}>
                  {t('signup_login_btn')}
                </BaseText>
              </TouchableOpacity>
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
  );
};

export default UnderConstruction;
