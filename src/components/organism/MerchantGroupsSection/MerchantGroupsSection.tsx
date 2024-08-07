import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Languages } from '@/enums/Languages';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BaseText } from '@/components/atoms';
import { useTranslation } from 'react-i18next';
import { LookupModule } from '@/store/localStore';

import i18next from 'i18next/index';
import { IMerchantType } from '@/types/schemas/merchant';
import { useTheme } from '@/theme';
import { useDispatch, useSelector } from 'react-redux';
import { getMerchantCategoriesAction } from '@/store/localStore/merchantStore/action';
import { selectMerchantCategoriesList } from '@/store/localStore/merchantStore/selectors';
import ImageVariant from '../../atoms/ImageVariant/ImageVariant';

type MerchantGroupsProps = {
  onPress: (id: IMerchantType) => void;
};
const MerchantGroupsSection = ({ onPress }: MerchantGroupsProps) => {
  const { t } = useTranslation('common');
  const { images, layout, borders, gutters } = useTheme();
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

  useEffect(() => {
    dispatch(LookupModule.actions.getGovernorateAction({}));
  }, []);

  return (
    <View style={[gutters.paddingBottom_40]}>
      <BaseText
        variant={TextVariant.H2}
        weight={TextWeight.Bold}
        textAlign={'left'}>
        {t('ExplorePerCategory')}
      </BaseText>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          gap: 10,
          flexWrap: 'wrap',
          marginTop: 20,
        }}>
        {merchantTypes?.map(item => (
          <TouchableOpacity
            key={item.id}
            onPress={() => handleSelectCategory(item)}
            style={[
              borders.rounded_20,
              gutters.padding_10,
              { height: 180, backgroundColor: '#E3DAD6', minWidth: '48%' },
            ]}>
            <View style={[layout.relative, layout.fullHeight]}>
              <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                {i18next.language === Languages.AR ? item.nameAr : item.nameEn}
              </BaseText>
              <ImageVariant
                source={images.common.schoolsIllustration}
                style={{
                  height: 150,
                  objectFit: 'contain',
                  position: 'absolute',
                  right: -10,
                  bottom: -20,
                }}
              />
            </View>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default MerchantGroupsSection;
