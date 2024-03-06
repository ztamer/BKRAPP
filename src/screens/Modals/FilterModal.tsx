import { ScrollView, View } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { moderateScale } from '@/helpers/dim';
import { CombinedHeaderLayout } from '@/components/template';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BaseButton, BaseText } from '@/components/atoms';
import { useTheme } from '@/theme';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { FilterButton } from '@/components/molecules';

export type Filter = {
  id: string;
  labelAr: string;
  labelEn: string;
};
const SortingCriteriaMock: Filter[] = [
  { id: 'AtoZ', labelAr: 'من أ إلى ي', labelEn: 'From A to Z' },
  { id: 'ZtoA', labelAr: 'من ي إلى أ', labelEn: 'From Z to A' },
  {
    id: 'lowToHight',
    labelAr: 'من الأقل إلى الأعلى سعراً',
    labelEn: 'From lowest to highest price',
  },
  {
    id: 'hightToLow',
    labelAr: 'من الأعلى إلى الأقل سعراً',
    labelEn: 'From highest to lowest price',
  },
];
const citiesInEgypt: Filter[] = [
  {
    id: 'cairo',
    labelAr: 'القاهرة',
    labelEn: 'Cairo',
  },
  {
    id: 'alexandria',
    labelAr: 'الإسكندرية',
    labelEn: 'Alexandria',
  },
  {
    id: 'giza',
    labelAr: 'الجيزة',
    labelEn: 'Giza',
  },
  {
    id: 'sharmElSheikh',
    labelAr: 'شرم الشيخ',
    labelEn: 'Sharm El Sheikh',
  },
  {
    id: 'hurghada',
    labelAr: 'الحرج',
    labelEn: 'Hurghada',
  },
  {
    id: 'luxor',
    labelAr: 'لوكسور',
    labelEn: 'Luxor',
  },
  {
    id: 'portSaid',
    labelAr: 'بورسعيد',
    labelEn: 'Port Said',
  },
  {
    id: 'suez',
    labelAr: 'السويس',
    labelEn: 'Suez',
  },
  {
    id: 'tanta',
    labelAr: 'طنطا',
    labelEn: 'Tanta',
  },
  {
    id: 'mahallaElKubra',
    labelAr: 'محلة الكبرى',
    labelEn: 'Mahalla El Kubra',
  },
];

const FilterModal = () => {
  const { gutters, layout } = useTheme();
  const [selectedCriteria, setSelectedCriteria] = useState<string>('');
  const [selectedCities, setSelectedCities] = useState<Filter[]>([]);
  const modalRef = useRef<BottomSheetModal>(null);
  const closeBottomSheet = () => {
    if (modalRef.current) {
      modalRef.current.close();
    }
  };
  useEffect(() => {
    if (modalRef.current) {
      modalRef.current.present();
    }
  }, []);
  return (
    <CombinedHeaderLayout
      actionText={'Filter'}
      isLoading={false}
      handleClose={closeBottomSheet}>
      <ScrollView
        style={layout.flex_1}
        onLayout={event => {
          const { height } = event.nativeEvent.layout;
          console.log('ScrollView height:', height);
        }}>
        <View style={[gutters.marginVertical_12]}>
          <BaseText variant={TextVariant.H3} weight={TextWeight.Bold}>
            Sorting
          </BaseText>
          {SortingCriteriaMock &&
            SortingCriteriaMock.map(criteria => (
              <FilterButton
                key={criteria.id}
                label={criteria.labelEn}
                isSelected={selectedCriteria === criteria.id}
                onSelect={() => setSelectedCriteria(criteria.id)}
              />
            ))}
          <BaseText textAlign={'center'} color={'gray100'}>
            ______________________________________
          </BaseText>
        </View>
        <View style={[gutters.marginVertical_12]}>
          <BaseText variant={TextVariant.H3} weight={TextWeight.Bold}>
            City
          </BaseText>
          {citiesInEgypt &&
            citiesInEgypt.map(city => (
              <FilterButton
                key={city.id}
                label={city.labelEn}
                isSelected={selectedCities.some(
                  selectedCity => selectedCity.id === city.id,
                )}
                type={'checkBox'}
                onSelect={() => {
                  const isCitySelected = selectedCities.some(
                    selectedCity => selectedCity.id === city.id,
                  );
                  if (isCitySelected) {
                    setSelectedCities(
                      selectedCities.filter(
                        selectedCity => selectedCity.id !== city.id,
                      ),
                    );
                  } else {
                    setSelectedCities([...selectedCities, city]);
                  }
                }}
              />
            ))}
          <BaseText textAlign={'center'} color={'gray100'}>
            ______________________________________
          </BaseText>
        </View>
      </ScrollView>
      <BaseButton
        onPress={closeBottomSheet}
        label={'Apply filter'}
        style={[gutters.marginVertical_10]}
        width={moderateScale(133)}
        height={moderateScale(45)}
      />
    </CombinedHeaderLayout>
  );
};

export default FilterModal;
