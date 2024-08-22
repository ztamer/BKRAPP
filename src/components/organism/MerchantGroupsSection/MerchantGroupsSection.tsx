import React, { useEffect, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { Languages } from '@/enums/Languages';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { BaseText } from '@/components/atoms';
import { useTranslation } from 'react-i18next';

import i18next from 'i18next/index';
import { IMerchantType } from '@/types/schemas/merchant';
import { useTheme } from '@/theme';
import { useDispatch, useSelector } from 'react-redux';
import { getMerchantCategoriesAction } from '@/store/localStore/merchantStore/action';
import { selectMerchantCategoriesList } from '@/store/localStore/merchantStore/selectors';
import ImageVariant from '../../atoms/ImageVariant/ImageVariant';
import { Dim, moderateScale } from '@/helpers/dim';
import { ArrowLineRight } from '@/components/atoms/Icons';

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

  const getMerchantImage = (type: string) => {
    switch (type) {
      case 'SCHOOL':
        return images.common.schoolsIllustration;
        break;
      case 'UNIVERSITY':
        return images.common.universitiesIllustration;
        break;
      case 'NURSERY':
        return images.common.nurseriesIllustration;
        break;
      default:
        return images.common.schoolsIllustration;
    }
  };

  return (
    <View style={[layout.flex_1]}>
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
              {
                width: Dim.getFullWidth() / 2 - 20,
                height: Dim.getFullWidth() / 2 - 20,
                backgroundColor: '#E3DAD6',
                flexDirection: 'row',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
              },
            ]}>
            <View style={[layout.fullHeight]}>
              <View
                style={[
                  layout.row,
                  layout.justifyBetween,
                  gutters.paddingRight_10,
                ]}>
                <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
                  {item?.title?.[i18next.language] ??
                    item?.title?.[Languages.AR]}
                </BaseText>
                <ArrowLineRight />
              </View>
              <ImageVariant
                source={getMerchantImage(item.key)}
                style={{
                  objectFit: 'fill',
                  width: Dim.getFullWidth() / 2 - moderateScale(30),
                  justifyContent: 'space-between',
                  paddingHorizontal: 15,
                  position: 'relative',
                  bottom: moderateScale(-17),
                  borderBottomRightRadius: 20,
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
