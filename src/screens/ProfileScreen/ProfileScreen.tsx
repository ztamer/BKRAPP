import React from 'react';
import { FlatList, ListRenderItem, View } from 'react-native';
import { useTheme } from '@/theme';
import { BusinessProcessWrapper } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { NavigationItem } from '@/components/molecules';

type ProfileSettingsItem = {
  id: number;
  nameEn: string;
  nameAR: string;
};
const ProfileScreen = ({}: UserProfileScreenProps<Pages.PROFILE_SCREEN>) => {
  const { layout } = useTheme();
  const ProfileSettingsList: ProfileSettingsItem[] = [
    { id: 1, nameEn: 'Personal info', nameAR: 'المعلومات الشخصية' },
    { id: 2, nameEn: 'Support / Contact us', nameAR: 'الدعم / اتصل بنا' },
    { id: 3, nameEn: 'FAQs', nameAR: 'الأسئلة الشائعة' },
    { id: 4, nameEn: 'How it works', nameAR: 'كيف يعمل' },
    { id: 5, nameEn: 'Branch locator', nameAR: 'محدد الفروع' },
    { id: 6, nameEn: 'Payment methods', nameAR: 'طرق الدفع' },
    { id: 7, nameEn: 'Terms & conditions', nameAR: 'البنود والشروط' },
  ];
  const handleNavigateToItem = (id: number) => {
    console.log('navigation under construction ', id);
  };
  const profileItem: ListRenderItem<ProfileSettingsItem> = ({ item }) => (
    <NavigationItem
      key={item.id}
      label={item.nameEn}
      onPress={() => {
        handleNavigateToItem(item.id);
      }}
    />
  );
  return (
    <BusinessProcessWrapper>
      <View style={[layout.colVCenter, layout.fullHeight]}>
        <FlatList
          data={ProfileSettingsList}
          renderItem={profileItem}
          keyExtractor={item => `profile-${item.id}`}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
        />
      </View>
    </BusinessProcessWrapper>
  );
};
export default ProfileScreen;
