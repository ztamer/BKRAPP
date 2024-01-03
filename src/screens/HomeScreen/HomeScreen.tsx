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
import { CATEGORY_LIST, UNIVERSITY_DATA } from '@/__mocks__/home';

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
  const { fonts, layout, gutters } = useTheme();
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const handleSigneInBtn = () => {
    navigation.navigate(Pages.STARTUP_SCREEN);
  };
  return (
    <BuisnessProcessWrapper showLogo={false} showBackButton={false}>
      <View style={[layout.selfStart, gutters.marginVertical_12]}>
        <Text style={[fonts.size_24, fonts.textLeft, fonts.bold]}>Hello,</Text>
      </View>
      <BestDealsSection onPress={() => console.log('press')} />
      <DropDownSelectBox
        setSelected={val => console.log('selected', val)}
        data={CATEGORY_LIST}
        save={'key'}
        placeholder={'form_fields.category'}
        defaultOption={CATEGORY_LIST[1]}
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
