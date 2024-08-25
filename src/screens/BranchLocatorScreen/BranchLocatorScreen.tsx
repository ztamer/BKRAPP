import React, { useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { DropDownSelectBox } from '@/components/molecules';
import { moderateScale } from '@/helpers/dim';
import { PhoneIcon, SendIcon } from '@/components/atoms/Icons';
import {
  BaseText,
  TextVariant,
  TextWeight,
} from '@/components/atoms/BaseText/BaseText';
import { useTranslation } from 'react-i18next';

import { ImageVariant } from '@/components/atoms';
import ToggleSwitch from 'toggle-switch-react-native';

export interface BranchsDataItem {
  key: string;
  label: string;
  openingTime: string;
  status: string;
  // value: string | number;
}
type City = {
  key: string;
  label: string;
};

const citiesList: City[] = [
  { key: 'city1', label: 'City 1' },
  { key: 'city2', label: 'City 2' },
];

const handleSelectLevel = () => {};

const BranchLocatorScreen =
  ({}: UserProfileScreenProps<Pages.BRANCH_LOCATOR_SCREEN>) => {
    const { layout, gutters, fonts, common, images, borders } = useTheme();
    const { t } = useTranslation(['loan']);
    const [openBranchesStatus, setOpenBranchesStatus] = useState<boolean>(true);
    const BranchsDataItem = [
      {
        key: 'orouba',
        label: 'Lime Orouba',
        openingTime: 'From 8:30 am to 4am',
        status: 'Closing soon',
        branchImg: images.branches.orouba,
      },
      {
        key: 'Marghany',
        label: 'Lime Marghany',
        openingTime: 'From 8:30 am to 4am',
        status: 'Open',
        branchImg: images.branches.marghany,
      },
      {
        key: 'Maadi',
        label: 'Lime Maadi',
        openingTime: 'From 8:30 am to 3am',
        status: 'Closing soon',
        branchImg: images.branches.maadi,
      },
      {
        key: 'Cairo',
        label: 'Lime New Cairo',
        openingTime: 'From 8:30 am to 3am',
        status: 'Closed',
        branchImg: images.branches.new_cairo,
      },
    ];
    const getStatusColor = (status: string): string => {
      switch (status) {
        case 'Open':
          return '#C3D72D';
        case 'Closing soon':
          return '#CC7E22';
        case 'Closed':
          return '#006A73';
        default:
          return 'primary';
      }
    };
    const getStatusBgColor = (status: string): string => {
      switch (status) {
        case 'Open':
          return '#006A73';
        case 'Closing soon':
          return '#F8EBDC';
        case 'Closed':
          return '#DEEBED';
        default:
          return 'primary';
      }
    };
    return (
      <SafeScreen title={'Branch locator'} displayBackIcon>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View
            style={[
              layout.colVCenter,
              gutters.marginBottom_80,
              gutters.paddingHorizontal_16,
            ]}>
            <View style={[layout.row, gutters.columnGap_5]}>
              <View style={[layout.col, gutters.rowGap_5]}>
                <BaseText variant={TextVariant.M}>
                  {t('LocatorScreen.City')}
                </BaseText>
                <DropDownSelectBox
                  setSelected={() => handleSelectLevel()}
                  data={citiesList}
                  save={'key'}
                  placeholder={'Select...'}
                  defaultOption={citiesList[0]}
                  search={false}
                  maxWidth={moderateScale(168)}
                  boxStyles={[{ borderWidth: 1, borderColor: '#8ABABF' }]}
                />
              </View>
              <View style={[layout.col, gutters.rowGap_5]}>
                <BaseText variant={TextVariant.M}>
                  {t('LocatorScreen.Area')}
                </BaseText>
                <DropDownSelectBox
                  setSelected={() => handleSelectLevel()}
                  data={citiesList}
                  save={'key'}
                  placeholder={'Select...'}
                  defaultOption={citiesList[0]}
                  search={false}
                  maxWidth={moderateScale(168)}
                  boxStyles={[{ borderWidth: 1, borderColor: '#8ABABF' }]}
                />
              </View>
            </View>

            <View
              style={[
                layout.rowHCenter,
                layout.fullWidth,
                layout.justifyBetween,
                gutters.marginVertical_20,
              ]}>
              <BaseText variant={TextVariant.M} color={'gray200'}>
                {t('LocatorScreen.ViewBranches')}
              </BaseText>
              <ToggleSwitch
                isOn={openBranchesStatus}
                onColor={'#f4f3f4'}
                offColor={'#DEEBED'}
                circleColor={openBranchesStatus ? '#f4f3f4' : '#006A73'}
                onToggle={isOn => {
                  setOpenBranchesStatus(isOn);
                }}
              />
            </View>
            <View
              style={[
                layout.row,
                gutters.columnGap_5,
                layout.fullWidth,
                layout.itemsCenter,
                gutters.marginBottom_16,
              ]}>
              <PhoneIcon width={moderateScale(18)} height={moderateScale(18)} />
              <BaseText
                variant={TextVariant.M}
                color={'gray200'}
                textAlign={'left'}>
                {t('LocatorScreen.Help')}
              </BaseText>
              <BaseText
                variant={TextVariant.M}
                textAlign={'left'}
                color={'primary'}
                style={[fonts.textUnderLine, fonts.bold]}>
                {t('LocatorScreen.CallUs')} 16555
              </BaseText>
            </View>
            {BranchsDataItem.map(item => (
              <View
                key={item.key}
                style={[
                  common.divider,
                  layout.row,
                  layout.justifyBetween,
                  layout.fullWidth,
                  gutters.marginVertical_12,
                  gutters.paddingBottom_16,
                ]}>
                <ImageVariant source={item.branchImg} resizeMode={'contain'} />
                <View
                  style={[
                    layout.row,
                    layout.justifyBetween,
                    layout.width70,
                    layout.itemsCenter,
                  ]}>
                  <View>
                    <BaseText variant={TextVariant.H3}>{item.label}</BaseText>
                    <BaseText variant={TextVariant.M} style={[fonts.gray500]}>
                      {item.openingTime}
                    </BaseText>
                    <View
                      style={[
                        borders.rounded_20,
                        {
                          backgroundColor: getStatusBgColor(item.status),
                          alignSelf: 'flex-start',
                        },
                        gutters.paddingHorizontal_12,
                        gutters.paddingBottom_5,
                        gutters.marginTop_10,
                      ]}>
                      <BaseText
                        variant={TextVariant.M}
                        style={[
                          {
                            color: getStatusColor(item.status),
                          },
                        ]}>
                        {item.status}
                      </BaseText>
                    </View>
                  </View>
                  <TouchableOpacity
                    onPress={() => {}}
                    style={[layout.row, layout.center, gutters.columnGap_5]}>
                    <BaseText
                      variant={TextVariant.M}
                      weight={TextWeight.Bold}
                      color={'primary'}>
                      Visit
                    </BaseText>
                    <SendIcon width={18} height={18} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </SafeScreen>
    );
  };

export default BranchLocatorScreen;
