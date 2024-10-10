import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '@/theme';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
  SafeScreen,
} from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Modals, Pages } from '@/enums/Pages';
import { Spacer } from '@/components/molecules';
import { moderateScale } from '@/helpers/dim';
import {
  DropDownArrowIcon,
  PhoneIcon,
  SendIcon,
} from '@/components/atoms/Icons';
import {
  BaseText,
  TextVariant,
  TextWeight,
} from '@/components/atoms/BaseText/BaseText';
import { useTranslation } from 'react-i18next';

import { ImageVariant } from '@/components/atoms';
import ToggleSwitch from 'toggle-switch-react-native';
import { LookupModule } from '@/store/localStore';
import { useDispatch, useSelector } from 'react-redux';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import SelectAreaCity from './SelectAreaCity';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';

export interface BranchsDataItem {
  key: string;
  label: string;
  openingTime: string;
  status: string;
  // value: string | number;
}

const BranchLocatorScreen =
  ({}: UserProfileScreenProps<Pages.BRANCH_LOCATOR_SCREEN>) => {
    const dispatch = useDispatch();
    const { layout, gutters, fonts, common, images, borders } = useTheme();
    const { t } = useTranslation(['loan']);
    const selectCityRef = useRef<BottomSheetModalMethods>(null);
    const selectAreaRef = useRef<BottomSheetModalMethods>(null);

    const governorateList = useSelector(
      LookupModule.selectors.governorateListSelector,
    );

    const isLoading = useSelector(
      LookupModule.selectors.isGettingGovernorateSelector,
    );

    const [governorate, setGovernorate] = useState<string>('');
    const [area, setArea] = useState<string>('');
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

    useEffect(() => {
      dispatch(
        LookupModule.actions.getGovernorateAction({
          category: 'governorate_list',
          name: 'governorates',
          depth: 1,
        }),
      );
    }, []);

    const citiesList = useMemo(
      () =>
        governorateList?.values?.map((gov: any) => {
          return {
            key: gov?.key,
            value: gov?.value,
            /* eslint-disable @typescript-eslint/no-shadow */
            areas: gov?.children?.content?.map((area: any) => {
              return {
                key: area?.key,
                value: area?.value,
              };
            }),
          };
        }),
      [JSON.stringify(governorateList?.length)],
    );

    const selectedAreaS = useMemo(
      () =>
        citiesList?.find((city: any) => {
          if (governorate) {
            return city?.value === governorate;
          }

          return false;
        })?.areas ?? [],
      [JSON.stringify(citiesList), governorate],
    );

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
              <View style={[layout.col, layout.flex_1]}>
                <BaseText variant={TextVariant.M}>
                  {t('LocatorScreen.City')}
                </BaseText>
                <Spacer height={moderateScale(10)} />
                <TouchableOpacity
                  onPress={() => {
                    selectCityRef.current?.present();
                  }}
                  style={{
                    borderWidth: 1,
                    borderColor: '#8ABABF',
                    borderRadius: 12,
                    padding: 10,
                    paddingHorizontal: 20,
                    height: moderateScale(56),
                    justifyContent: 'center',
                  }}>
                  <View
                    style={[layout.row, layout.center, layout.justifyBetween]}>
                    <BaseText
                      variant={TextVariant.M}
                      style={{ fontWeight: '700' }}>
                      {governorate || 'Select city'}
                    </BaseText>

                    <DropDownArrowIcon
                      style={{
                        alignSelf: 'center',
                        marginLeft: 10,
                      }}
                    />
                  </View>
                </TouchableOpacity>
              </View>
              <View style={[layout.col, layout.flex_1]}>
                <BaseText variant={TextVariant.M}>
                  {t('LocatorScreen.Area')}
                </BaseText>
                <Spacer height={moderateScale(10)} />

                <TouchableOpacity
                  onPress={() => {
                    selectAreaRef.current?.present();
                  }}
                  style={{
                    borderWidth: 1,
                    borderColor: '#8ABABF',
                    borderRadius: 12,
                    padding: 10,
                    paddingHorizontal: 20,
                    height: moderateScale(56),
                    justifyContent: 'center',
                  }}>
                  <View
                    style={[layout.row, layout.center, layout.justifyBetween]}>
                    <BaseText
                      variant={TextVariant.M}
                      style={{ fontWeight: '700' }}>
                      {area || 'Select Area'}
                    </BaseText>

                    <DropDownArrowIcon
                      style={{
                        alignSelf: 'center',
                        marginLeft: 10,
                      }}
                    />
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            <View
              style={[
                layout.rowHCenter,
                layout.fullWidth,
                layout.justifyBetween,
                gutters.marginVertical_20,
              ]}>
              <View style={[layout.width75]}>
                <BaseText variant={TextVariant.M} color={'gray500'}>
                  {t('LocatorScreen.ViewBranches')}
                </BaseText>
              </View>
              <ToggleSwitch
                isOn={openBranchesStatus}
                circleColor={openBranchesStatus ? '#f4f3f4' : '#006A73'}
                size={'medium'}
                trackOnStyle={{
                  backgroundColor: 'white',
                  borderWidth: 1,
                  borderColor: '#f4f3f4',
                }}
                trackOffStyle={{
                  backgroundColor: 'white',
                  borderWidth: 1,
                  borderColor: '#006A73',
                }}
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
                color={'gray500'}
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
                  gutters.marginBottom_15,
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
        <BottomSheetContainer
          name={Modals.SELECT_CITY}
          ref={selectCityRef}
          enableDismissOnClose
          onDismiss={() =>
            selectCityRef &&
            selectCityRef.current &&
            selectCityRef.current.close()
          }
          snapPoints={['50%']}>
          <BottomSheetScrollView
            style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
            <CombinedHeaderLayout
              isLoading={false}
              handleClose={() => {
                selectCityRef.current?.close();
              }}
              actionText={t('LocatorScreen.City')}>
              {isLoading ? (
                <ActivityIndicator size={'large'} />
              ) : (
                <SelectAreaCity
                  onChange={value => {
                    if (value) {
                      setGovernorate(value);
                      setTimeout(() => {
                        selectCityRef.current?.close();
                      }, 1300);
                    }
                  }}
                  options={citiesList ?? []}
                />
              )}
            </CombinedHeaderLayout>
          </BottomSheetScrollView>
        </BottomSheetContainer>

        <BottomSheetContainer
          name={Modals.SELECT_AREA}
          ref={selectAreaRef}
          enableDismissOnClose
          onDismiss={() =>
            selectAreaRef &&
            selectAreaRef.current &&
            selectAreaRef.current.close()
          }
          snapPoints={['50%']}>
          <BottomSheetScrollView
            style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
            <CombinedHeaderLayout
              isLoading={false}
              handleClose={() => {
                selectAreaRef.current?.close();
              }}
              actionText={t('LocatorScreen.Area')}>
              <SelectAreaCity
                onChange={value => {
                  if (value) {
                    setArea(value);
                    setTimeout(() => {
                      selectAreaRef.current?.close();
                    }, 1300);
                  }
                }}
                options={selectedAreaS ?? []}
              />
            </CombinedHeaderLayout>
          </BottomSheetScrollView>
        </BottomSheetContainer>
      </SafeScreen>
    );
  };

export default BranchLocatorScreen;
