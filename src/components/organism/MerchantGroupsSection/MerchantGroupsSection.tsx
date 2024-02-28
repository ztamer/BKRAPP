import React, { useState } from 'react';
import {
  FlatList,
  ImageBackground,
  ListRenderItem,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  View,
} from 'react-native';
import { Languages } from '@/enums/Languages';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BaseText } from '@/components/atoms';
import { useTranslation } from 'react-i18next';

import i18next from 'i18next/index';
import { MerchantCategories, MerchantCategory } from '@/types/schemas/merchant';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';

type MerchantGroupsProps = {
  onPress: (id: string) => void;
};
const MerchantGroupsSection = ({ onPress }: MerchantGroupsProps) => {
  const { t } = useTranslation('common');
  const [refreshing, setRefreshing] = useState(false);
  const { images, layout } = useTheme();
  const handleEndReached = () => {
    // TO do fetch featured next
  };
  const handleRefresh = () => {
    setRefreshing(true);
    setRefreshing(false);
  };
  const handleSelectCategory = (id: string) => {
    onPress(id);
  };
  const renderCategoryItem: ListRenderItem<MerchantCategory> = ({ item }) => (
    <TouchableOpacity
      key={item.id}
      onPress={() => handleSelectCategory(item.id)}>
      <ImageBackground
        source={images.defaultIllustration}
        style={[{ width: moderateScale(190), height: moderateScale(110) }]}
        resizeMode={'cover'}>
        <View style={[layout.absolute, styles.bgImage]}>
          <BaseText variant={TextVariant.M}>
            {i18next.language === Languages.AR ? item.valueAR : item.valueEn}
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
        data={MerchantCategories}
        renderItem={renderCategoryItem}
        numColumns={2}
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
        showsHorizontalScrollIndicator={false}
        onEndReached={handleEndReached}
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
