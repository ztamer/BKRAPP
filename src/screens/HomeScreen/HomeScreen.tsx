import React from 'react';
import { Text, View } from 'react-native';
import { useTheme } from '@/theme';
import { Pages } from '@/enums/Pages';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import { useNavigation } from '@react-navigation/native';
import { BuisnessProcessWrapper } from '@/components/template';
import { DropDownSelectBox } from '@/components/molecules';
import { moderateScale } from '@/helpers/dim';
import { OrganizationCard, BestDealsSection } from '@/components/organism';

export type Organization = {
  id: number;
  imagePath: any;
  titleAR: string;
  title: string;
  price: string;
};

type HomeScreenNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.HOME_SCREEN
>;
function HomeScreen() {
  const { fonts, layout, gutters, images } = useTheme();
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const handleSigneInBtn = () => {
    navigation.navigate(Pages.STARTUP_SCREEN);
  };
  const categoriesList = [
    { key: 'a', value: 'Liverpool international School' },
    { key: 'b', value: 'Dome International School' },
    { key: 'c', value: 'British International College' },
    { key: 'd', value: 'Digital school' },
  ];
  const UNIVERSITY_DATA = [
    {
      id: 1,
      imagePath: images.home.home_3,
      titleAR: 'British International College',
      title: 'British International College',
      price: ' 300,000 EGP',
    },
    {
      id: 2,
      imagePath: images.home.home_2,
      titleAR: 'خطط سداد مرنة',
      title: 'Flexible payment plans',
      price: ' 230,000 EGP',
    },
    {
      id: 3,
      imagePath: images.home.home_1,
      titleAR: 'التحقق السريع',
      title: 'Fast Verification',
      price: ' 200,000 EGP',
    },
  ];
  return (
    <BuisnessProcessWrapper showLogo={false} showBackButton={false}>
      <View style={[layout.selfStart, gutters.marginVertical_12]}>
        <Text style={[fonts.size_24, fonts.textLeft, fonts.bold]}>Hello,</Text>
      </View>
      <BestDealsSection onPress={() => console.log('press')} />
      <DropDownSelectBox
        setSelected={val => console.log('selected', val)}
        data={categoriesList}
        save={'key'}
        placeholder={'form_fields.category'}
        defaultOption={categoriesList[1]}
        search={false}
        maxWidth={moderateScale(335)}
      />
      {UNIVERSITY_DATA.map(item => (
        <OrganizationCard
          key={item.id}
          item={item}
          handleDetails={handleSigneInBtn}
        />
      ))}
    </BuisnessProcessWrapper>
  );
}

export default HomeScreen;
