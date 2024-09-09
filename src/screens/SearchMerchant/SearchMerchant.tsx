import React, { useState } from 'react';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { TouchableWithoutFeedback, View } from 'react-native';
import { SafeScreen } from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { useTranslation } from 'react-i18next';
import { BaseText, TextInputField } from '@/components/atoms';
import {
  BackIcon,
  CloseIcon,
  SearchIcon,
  TimeIcon,
} from '@/components/atoms/Icons';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';

const SearchMerchant = ({
  navigation,
}: ApplicationScreenProps<Pages.SEARCH_SCREEN>) => {
  const { gutters, backgrounds, borders, layout, colors, common } = useTheme();
  const { t } = useTranslation(['home']);
  const [filter, setFilter] = useState('');

  const recentSearches = ['American', 'Dokki', 'French schools'];
  const recentSuggestions = [
    'Universities',
    'Schools',
    'Nurseries',
    'Britsh curriculm',
    'FB Baccalauréat',
  ];
  return (
    <SafeScreen style={[]}>
      <View
        style={[
          layout.row,
          layout.justifyBetween,
          layout.rowHCenter,
          gutters.columnGap_20,
          gutters.paddingHorizontal_20,
          gutters.paddingVertical_20,
        ]}>
        <TouchableWithoutFeedback
          onPress={() => navigation.goBack()}
          style={{ flex: 1, paddingRight: 20 }}>
          <BackIcon width={moderateScale(20)} height={moderateScale(20)} />
        </TouchableWithoutFeedback>
        <View style={[{ flex: 2 }]}>
          <TextInputField
            value={filter}
            onChangeText={setFilter}
            placeholder={'Search...'}
            leftAccessory={() => (
              <SearchIcon
                fill={'#8ABABF'}
                height={moderateScale(18)}
                width={moderateScale(18)}
              />
            )}
            customStyle={{
              textContainer: { borderRadius: 12, borderColor: colors.primary },
            }}
          />
        </View>
      </View>
      <View style={[gutters.paddingHorizontal_20]}>
        <BaseText
          variant={TextVariant.M}
          color={'bodyGray2'}
          weight={TextWeight.Medium}
          style={[{ lineHeight: 20 }]}>
          {t('recent_searches')}
        </BaseText>
        <View>
          {recentSearches.map((text: string, index: number) => (
            <View
              key={text + index.toString()}
              style={[
                layout.row,
                layout.justifyBetween,
                layout.rowHCenter,
                gutters.paddingVertical_12,
                index < recentSearches.length - 1 && {
                  ...{
                    borderBottomColor: colors.primaryLight500,
                    borderBottomWidth: 1,
                  },
                },
              ]}>
              <View
                style={[
                  layout.row,
                  layout.justifyStart,
                  gutters.columnGap_10,
                  layout.rowHCenter,
                ]}>
                <View
                  style={[
                    gutters.padding_10,
                    backgrounds.primaryLight500,
                    borders.rounded_50,
                  ]}>
                  <TimeIcon width={20} height={20} />
                </View>
                <BaseText
                  style={{ fontSize: moderateScale(15) }}
                  weight={TextWeight.Bold}>
                  {text}
                </BaseText>
              </View>
              <CloseIcon width={16} height={16} />
            </View>
          ))}
        </View>
      </View>
      <View
        style={[
          common.dividerLarge,
          layout.center,
          layout.itemsCenter,
          layout.fullWidth,
        ]}
      />
      <View
        style={[
          gutters.paddingHorizontal_20,
          gutters.rowGap_16,
          gutters.paddingVertical_16,
        ]}>
        <BaseText
          variant={TextVariant.M}
          weight={TextWeight.Medium}
          color={'bodyGray2'}
          style={[{ lineHeight: 20 }]}>
          {t('search_suggestions')}
        </BaseText>
        <View
          style={[
            layout.row,
            layout.justifyStart,
            layout.fullWidth,
            { flexWrap: 'wrap', columnGap: 8, rowGap: 8 },
          ]}>
          {recentSuggestions.map((text: string, index: number) => (
            <View
              key={index}
              style={[
                backgrounds.primaryLight500,
                borders.rounded_50,
                gutters.paddingHorizontal_20,
                gutters.paddingVertical_5,
              ]}>
              <BaseText
                weight={TextWeight.Bold}
                color={'primary'}
                style={{ fontWeight: '700', fontSize: moderateScale(15) }}>
                {text}
              </BaseText>
            </View>
          ))}
        </View>
      </View>
    </SafeScreen>
  );
};
export default SearchMerchant;
