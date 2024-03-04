import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { BusinessProcessWrapper } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { LabeledIcon, NavigationItem } from '@/components/molecules';
import { LogoutIcon } from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import { useDispatch } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';

type ProfileSettingsItem = {
  id: number;
  nameEn: string;
  nameAR: string;
};

const ProfileScreen = ({}: UserProfileScreenProps<Pages.PROFILE_SCREEN>) => {
  const { layout, gutters, fonts } = useTheme();
  const ProfileSettingsList: ProfileSettingsItem[] = [
    { id: 1, nameEn: 'Personal info', nameAR: 'المعلومات الشخصية' },
    { id: 2, nameEn: 'Support / Contact us', nameAR: 'الدعم / اتصل بنا' },
    { id: 3, nameEn: 'FAQs', nameAR: 'الأسئلة الشائعة' },
    { id: 4, nameEn: 'How it works', nameAR: 'كيف يعمل' },
    { id: 5, nameEn: 'Branch locator', nameAR: 'محدد الفروع' },
    { id: 6, nameEn: 'Payment methods', nameAR: 'طرق الدفع' },
    { id: 7, nameEn: 'Terms & conditions', nameAR: 'البنود والشروط' },
  ];
  const dispatch = useDispatch();
  const handleNavigateToItem = (id: number) => {
    console.log('navigation under construction ', id);
  };

  return (
    <BusinessProcessWrapper>
      <View style={[layout.colVCenter]}>
        {ProfileSettingsList.map(item => (
          <NavigationItem
            key={item.id}
            label={item.nameEn}
            onPress={() => handleNavigateToItem(item.id)}
          />
        ))}
      </View>
      <View
        style={[
          gutters.marginVertical_20,
          layout.itemsStart,
          gutters.marginHorizontal_12,
        ]}>
        <LabeledIcon
          leftIcon={
            <LogoutIcon
              fill={fonts.red500.color}
              width={moderateScale(18)}
              height={moderateScale(18)}
            />
          }
          rightLabel={'logout'}
          color={'red500'}
          onPress={() => {
            dispatch(AuthModule.actions.authLogoutRequestAction());
          }}
        />
      </View>
    </BusinessProcessWrapper>
  );
};

export default ProfileScreen;
