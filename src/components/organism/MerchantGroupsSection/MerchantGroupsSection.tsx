import React from 'react';
import {
  FlatList,
  ImageBackground,
  ListRenderItem,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Languages } from '@/enums/Languages';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BaseText } from '@/components/atoms';
import { useTranslation } from 'react-i18next';

import i18next from 'i18next/index';
import { IMerchantType, merchantType } from '@/types/schemas/merchant';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { useDispatch } from 'react-redux';
import { setSelectedMerchantTypeAction } from '@/store/localStore/merchantStore/action';

type MerchantGroupsProps = {
  onPress: (id: IMerchantType) => void;
};
const MerchantGroupsSection = ({ onPress }: MerchantGroupsProps) => {
  const { t } = useTranslation('common');
  const { images, layout } = useTheme();
  const dispatch = useDispatch();
  const handleSelectCategory = (id: IMerchantType) => {
    dispatch(setSelectedMerchantTypeAction(id));
    onPress(id);
  };
  const renderCategoryItem: ListRenderItem<IMerchantType> = ({ item }) => (
    <TouchableOpacity key={item.id} onPress={() => handleSelectCategory(item)}>
      <ImageBackground
        source={images.defaultIllustration}
        style={[{ width: moderateScale(190), height: moderateScale(110) }]}
        resizeMode={'cover'}>
        <View style={[layout.absolute, styles.bgImage]}>
          <BaseText variant={TextVariant.M}>
            {i18next.language === Languages.AR ? item.valueAr : item.valueEn}
          </BaseText>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );

  return (
    <View>
      <BaseText
        variant={TextVariant.H2}
        weight={TextWeight.Bold}
        textAlign={'left'}>
        {t('ExplorePerCategory')}
      </BaseText>
      <FlatList
        data={merchantType}
        renderItem={renderCategoryItem}
        horizontal
        keyExtractor={item => `category-${item.id}`}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  bgImage: {
    bottom: moderateScale(40),
    left: moderateScale(30),
    right: 0,
  },
});
export default MerchantGroupsSection;
