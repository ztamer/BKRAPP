import React, { useEffect, useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { useTheme } from '@/theme';
import { Pages } from '@/enums/Pages';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import { useNavigation } from '@react-navigation/native';
import { SafeScreen } from '@/components/template';
import { DropDownSelectBox } from '@/components/molecules';
import { moderateScale } from '@/helpers/dim';
import { OrganizationCard, BestDealsSection } from '@/components/organism';
import { CATEGORY_LIST } from '@/__mocks__/home';
import { UNIVERSITY_DATA, UniversityDataItem } from '@/__mocks__/simulator';
import { useTranslation } from 'react-i18next';

type HomeScreenNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.HOME_SCREEN
>;
function HomeScreen() {
  const { fonts, layout, gutters } = useTheme();
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const [universities, setUniversities] = useState<
    { key: number; value: string }[] | null
  >();
  const { t } = useTranslation(['common']);
  const handleSigneInBtn = (item: UniversityDataItem) => {
    navigation.navigate(Pages.ORGANIZATION_DETAILS_SCREEN, {
      orgDetails: item,
    });
  };
  useEffect(() => {
    setUniversities(
      UNIVERSITY_DATA.map(item => ({
        key: item.id,
        value: item.title,
      })),
    );
  }, []);
  return (
    <SafeScreen>
      <View
        style={[
          layout.selfStart,
          gutters.marginVertical_16,
          gutters.marginHorizontal_20,
        ]}>
        <Text style={[fonts.size_24, fonts.textLeft, fonts.bold]}>
          {t('Greeting')}
        </Text>
      </View>
      <BestDealsSection onPress={() => console.log('press')} />
      {universities && (
        <DropDownSelectBox
          setSelected={val => console.log('selected', val)}
          data={universities}
          save={'key'}
          placeholder={'form_fields.category'}
          defaultOption={CATEGORY_LIST[1]}
          search={false}
          maxWidth={moderateScale(335)}
        />
      )}
      <ScrollView>
        {UNIVERSITY_DATA.map(item => (
          <OrganizationCard
            key={item.id}
            item={item}
            handleDetails={() => handleSigneInBtn(item)}
          />
        ))}
      </ScrollView>
    </SafeScreen>
  );
}

export default HomeScreen;
