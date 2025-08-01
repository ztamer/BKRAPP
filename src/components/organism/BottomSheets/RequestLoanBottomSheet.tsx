import { BaseText, ImageVariant } from '@/components/atoms';
import { TextWeight } from '@/components/atoms/BaseText/BaseText';
import { ArrowLineRight } from '@/components/atoms/Icons';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { Languages } from '@/enums/Languages';
import { Modals, Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { getMerchantCategoriesAction } from '@/store/localStore/merchantStore/action';
import { selectMerchantCategoriesList } from '@/store/localStore/merchantStore/selectors';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { IMerchantType } from '@/types/schemas/merchant';
import { BottomSheetRefType } from '@/types/schemas/types';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import i18next from 'i18next';
import { forwardRef, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

const RequestLoanBottomSheet = forwardRef<BottomSheetModal>((_, ref) => {
  const { t } = useTranslation('common');
  const { gutters, layout, common, borders, fonts, images } = useTheme();

  const { isRTL } = useLanguageOrientation();

  const navigation = useNavigation<AppScreenProps<any>['navigation']>();

  const [merchantTypes, setMerchantTypes] = useState<
    IMerchantType[] | undefined
  >();

  const dispatch = useDispatch();

  const merchantCategories = useSelector(selectMerchantCategoriesList);

  useEffect(() => {
    if (!merchantCategories) {
      dispatch(getMerchantCategoriesAction());
    } else {
      setMerchantTypes(merchantCategories);
    }
  }, [merchantCategories]);

  const getMerchantImage = (type: string) => {
    switch (type) {
      case 'SCHOOL':
        return images.common.schoolsFullIllustration;
        break;
      case 'UNIVERSITY':
        return images.common.universitiesFullIllustration;
        break;
      case 'NURSERY':
        return images.common.nurseriesFullIllustration;
        break;
      default:
        return images.common.schoolsFullIllustration;
    }
  };

  const handleSelectCategory = (item: IMerchantType) => {
    (ref as BottomSheetRefType)?.current?.close();
    navigation.navigate(Pages.MERCHANT_LIST, { merchantCategory: item });
  };

  return (
    <BottomSheetContainer
      name={Modals.REQUEST_LOAN}
      ref={ref}
      enableDismissOnClose
      onDismiss={() => (ref as BottomSheetRefType)?.current?.close()}
      indicatorStyle={{ backgroundColor: '#DEEBED' }}
      snapPoints={['50%']}>
      <BottomSheetView
        style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
        <CombinedHeaderLayout
          isLoading={false}
          handleClose={() => {
            (ref as BottomSheetRefType)?.current?.close();
          }}
          actionText={t('REQUEST_LOAN')}
          customModalHeaderStyle={[gutters.marginBottom_12]}>
          <View
            style={[
              gutters.paddingHorizontal_20,
              layout.fullWidth,
              layout.justifyBetween,
              gutters.rowGap_10,
              gutters.paddingRight_18,
              gutters.marginTop_20,
            ]}>
            {merchantTypes?.map(item => (
              <View key={item.id}>
                <TouchableOpacity
                  key={item.id}
                  onPress={() => handleSelectCategory(item)}>
                  <View
                    style={[
                      borders.rounded_20,
                      layout.rowHCenter,
                      !isRTL && gutters.paddingRight_30,
                      isRTL && gutters.paddingLeft_30,
                      {
                        backgroundColor: '#E3DAD6',
                        flexDirection: 'row',
                        flexWrap: 'wrap',
                        justifyContent: 'space-between',
                      },
                      isRTL && layout.rowReverse,
                    ]}>
                    <View
                      style={[
                        layout.flex_1,
                        layout.rowHCenter,
                        isRTL && layout.rowReverse,
                      ]}>
                      <View
                        style={[
                          {
                            justifyContent: 'flex-start',
                            alignItems: isRTL ? 'flex-end' : 'flex-start',
                          },
                        ]}>
                        <ImageVariant
                          source={getMerchantImage(item.key)}
                          style={{
                            objectFit: 'contain',
                            width: moderateScale(90),
                            height: moderateScale(64),
                            borderBottomRightRadius: 20,
                            marginVertical: moderateScale(5),
                            marginHorizontal: moderateScale(10),
                          }}
                        />
                      </View>
                      <View
                        style={[
                          layout.row,
                          layout.justifyBetween,
                          gutters.padding_10,
                          { alignItems: 'center' },
                          isRTL && { flexDirection: 'row-reverse' },
                        ]}>
                        <BaseText
                          style={[fonts.size_16, layout.selfCenter]}
                          weight={TextWeight.Bold}>
                          {item?.title?.[i18next.language as 'fr' | 'ar'] ??
                            item?.title?.[Languages.AR]}
                        </BaseText>
                      </View>
                    </View>
                    <ArrowLineRight scaleX={isRTL ? -1 : 1} />
                  </View>
                </TouchableOpacity>
              </View>
            ))}
            <View />
          </View>
        </CombinedHeaderLayout>
      </BottomSheetView>
    </BottomSheetContainer>
  );
});

export default RequestLoanBottomSheet;
