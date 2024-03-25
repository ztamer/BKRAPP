import React, { useEffect, useState } from 'react';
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
import { IMerchantType } from '@/types/schemas/merchant';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { useDispatch, useSelector } from 'react-redux';
import { getMerchantCategoriesAction } from '@/store/localStore/merchantStore/action';
import { selectMerchantCategoriesList } from '@/store/localStore/merchantStore/selectors';

type MerchantGroupsProps = {
  onPress: (id: IMerchantType) => void;
};
const MerchantGroupsSection = ({ onPress }: MerchantGroupsProps) => {
  const { t } = useTranslation('common');
  const { images, layout } = useTheme();
  const merchantCategories = useSelector(selectMerchantCategoriesList);
  const [merchantTypes, setMerchantTypes] = useState<
    IMerchantType[] | undefined
  >();
  const dispatch = useDispatch();
  useEffect(() => {
    if (!merchantCategories) {
      dispatch(getMerchantCategoriesAction());
    } else {
      setMerchantTypes(merchantCategories);
    }
  }, [merchantCategories]);
  const handleSelectCategory = (id: IMerchantType) => {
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
            {i18next.language === Languages.AR ? item.nameAr : item.nameEn}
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
        data={merchantTypes}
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
