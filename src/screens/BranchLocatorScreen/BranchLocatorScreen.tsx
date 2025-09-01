/* eslint-disable no-nested-ternary */
import React, { FC, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  NativeScrollEvent,
  NativeSyntheticEvent,
  RefreshControl,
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
import ToggleSwitch from 'toggle-switch-react-native';
import { LookupModule } from '@/store/localStore';
import { useDispatch, useSelector } from 'react-redux';
import { BottomSheetScrollView } from '@gorhom/bottom-sheet';
import SelectAreaCity from './SelectAreaCity';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { Branch, ScheduleListType } from '@/types/schemas/branches';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import i18next from 'i18next';
import { useGeoLocation } from '@/hooks/useGeoLocation';
import { useBranchesList } from '@/hooks/useBranchesList';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import FastImage from 'react-native-fast-image';
import { ImageVariant } from '@/components/atoms';
import * as env from '../../../env.json';

export interface BranchsDataItem {
  key: string;
  label: string;
  openingTime: string;
  status: string;
  // value: string | number;
}

const getSeason = (): string => {
  const currentMonth = new Date().getMonth() + 1; // getMonth() returns 0-11

  if (currentMonth >= 12 || currentMonth <= 2) {
    return 'WINTER';
  }
  if (currentMonth === 4) {
    return 'RAMADAN';
  }
  if (currentMonth >= 6 && currentMonth <= 8) {
    return 'SUMMER';
  }
  return 'WINTER';
};

const getOpeningTime = (scheduleList: ScheduleListType) => {
  const schedule = scheduleList?.find(sch => sch?.type === getSeason());

  const startHour = schedule?.firstSessionStart?.[0];
  const startMinutes = schedule?.firstSessionStart?.[1];
  const start =
    startMinutes !== undefined && startMinutes === 0
      ? `${startHour ?? ''} ${i18next?.t('am') as string}`
      : `${startHour ?? ''}:${startMinutes ?? ''} ${
          i18next?.t('am') as string
        }`;
  if (schedule) {
    const endHour = parseInt(schedule?.secondSessionEnd?.[0].toString(), 10);
    const endMinutes = schedule?.secondSessionEnd?.[1];
    const endTime = `${endHour} ${
      endMinutes > 0
        ? `:${endMinutes} ${i18next?.t('pm') as string}`
        : `${i18next?.t('pm') as string}`
    }`;

    return `${i18next?.t('from') as string} ${start} ${
      i18next?.t('to') as string
    } ${endTime}`;
  }

  return '';
};

const BranchLocatorScreen: FC<
  UserProfileScreenProps<Pages.BRANCH_LOCATOR_SCREEN>
> = () => {
  const dispatch = useDispatch();
  const { layout, gutters, fonts, common, images, borders } = useTheme();
  const { t } = useTranslation(['branches']);

  const { isRTL } = useLanguageOrientation();

  const selectCityRef = useRef<BottomSheetModalMethods>(null);
  const selectAreaRef = useRef<BottomSheetModalMethods>(null);

  const governorateList = useSelector(
    LookupModule.selectors.filteredGovernorateListSelector,
  );

  const isLoading = useSelector(LookupModule.selectors.lookupLoadingSelector);

  const {
    data: branchesList,
    fetchNextPage,
    fetchData,
    isLoading: isRefreshing,
  } = useBranchesList();

  const [governorate, setGovernorate] = useState<string | undefined>(undefined);
  const [area, setArea] = useState<string | undefined>(undefined);
  const [openBranchesStatus, setOpenBranchesStatus] = useState<boolean>(false);
  const [errorLoadingLogo, setErrorLoadingLogo] = useState(false);
  const [loadingLogo, setLoadingLogo] = useState(false);

  const { getCurrentLocation, userLocation } = useGeoLocation();

  const getStatusColor = (status: string): string => {
    switch (status) {
      case 'OPENED':
        return '#C3D72D';
      case 'Closing soon':
        return '#CC7E22';
      case 'CLOSED':
        return '#006A73';
      default:
        return 'primary';
    }
  };
  const getStatusBgColor = (status: string): string => {
    switch (status) {
      case 'OPENED':
        return '#006A73';
      case 'Closing soon':
        return '#F8EBDC';
      case 'CLOSED':
        return '#DEEBED';
      default:
        return 'primary';
    }
  };

  useEffect(() => {
    dispatch(LookupModule.actions.getFilteredGovernorateAction({}));
    getCurrentLocation();
  }, []);

  useEffect(() => {
    fetchData(0, {
      openOnWeekend: openBranchesStatus,
      Lat: userLocation?.lat,
      Lng: userLocation?.lng,
      city: governorate,
      area,
      size: 5,
    });
  }, []);

  useEffect(() => {
    fetchData(0, {
      openOnWeekend: openBranchesStatus,
      Lat: userLocation?.lat,
      Lng: userLocation?.lng,
      city: governorate,
      area,
      size: 5,
    });
  }, [governorate, area, openBranchesStatus, userLocation]);

  const handleOpenMap = (item: Branch) => {
    try {
      if (item?.latitude && item?.longitude) {
        Linking.openURL(
          `https://www.google.com/maps/search/?api=1&query=${item?.latitude},${item?.longitude}`,
        );
      }
    } catch (e) {
      console.error('Error opening methods:', e);
    }
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
    const isCloseToBottom =
      layoutMeasurement.height + contentOffset.y >= contentSize.height - 20;
    if (isCloseToBottom) {
      fetchNextPage();
    }
  };

  const citiesList = governorateList?.map((gov: any) => {
    return {
      key: gov?.city,
      value: gov?.city,
      areas: gov?.areas?.map((filteredArea: string) => {
        return {
          key: filteredArea,
          value: filteredArea,
        };
      }),
    };
  });

  const selectedAreaS =
    citiesList?.find((city: any) => {
      if (governorate) {
        return city?.value === governorate;
      }

      return false;
    })?.areas ?? [];

  const renderItem = (item: Branch) => {
    const getImageDisplayCondtion = () =>
      item?.fullUrlImage && !errorLoadingLogo;
    const getImageLoading = () => loadingLogo;

    return (
      <View
        key={item.branchID}
        style={[
          layout.row,
          layout.justifyBetween,
          gutters.marginBottom_15,
          gutters.paddingHorizontal_16,
          gutters.paddingBottom_16,
          {
            flex: 1,
            borderBottomWidth: 1,
            borderBottomColor: '#DEEBED',
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}>
        {getImageDisplayCondtion() ? (
          <FastImage
            source={{
              uri: `${env?.GATEWAY_URL}${item?.fullUrlImage ?? ''}`,
              cache: FastImage.cacheControl.immutable,
            }}
            style={{
              height: moderateScale(80),
              width: moderateScale(80),
            }}
            onLoadStart={() => {
              setLoadingLogo(true);
            }}
            onLoadEnd={() => {
              setLoadingLogo(false);
            }}
            onError={() => {
              console.error('Error loading imageB: ', item?.fullUrlImage);
              setErrorLoadingLogo(true);
              setLoadingLogo(false);
            }}
            resizeMode={FastImage.resizeMode.contain}
          />
        ) : getImageLoading() ? (
          <SkeletonCard
            width={moderateScale(80)}
            height={moderateScale(80)}
            style={{
              borderRadius: moderateScale(20),
              marginHorizontal: moderateScale(10),
            }}
          />
        ) : (
          <ImageVariant
            source={images.branches.orouba}
            style={{
              maxHeight: moderateScale(80),
              maxWidth: moderateScale(80),
            }}
            resizeMode={FastImage.resizeMode.contain}
          />
        )}
        <View
          style={[
            layout.row,
            layout.justifyBetween,
            layout.itemsCenter,
            {
              flex: 3,
              paddingHorizontal: 13,
              flexDirection: isRTL ? 'row-reverse' : 'row',
            },
          ]}>
          <View>
            <BaseText
              variant={TextVariant.H3}
              textAlign={isRTL ? 'right' : 'left'}>
              {isRTL ? item?.branchName?.ar : item?.branchName?.en}
            </BaseText>
            <BaseText variant={TextVariant.M} style={[fonts.gray500]}>
              {getOpeningTime(item?.scheduleList)}
            </BaseText>
            <View
              style={[
                borders.rounded_20,
                {
                  backgroundColor: getStatusBgColor(item.status),
                  alignSelf: isRTL ? 'flex-end' : 'flex-start',
                },
                gutters.paddingHorizontal_12,
                gutters.paddingBottom_5,
                gutters.marginTop_10,
                isRTL && layout.rowReverse,
              ]}>
              <BaseText
                variant={TextVariant.M}
                textAlign={isRTL ? 'right' : 'left'}
                style={[
                  {
                    color: getStatusColor(item.status),
                  },
                ]}>
                 {i18next.language === 'ar' && item.status?.toLocaleLowerCase() === 'opened'
                    ? 'مفتوح'
                    : i18next.language === 'ar' && item.status?.toLocaleLowerCase() === 'closed'
                    ? 'مغلق'
                    : item.status?.toLocaleLowerCase()}
              </BaseText>
            </View>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => {
            handleOpenMap(item);
          }}
          style={[
            layout.row,
            layout.center,
            gutters.columnGap_5,
            isRTL && layout.rowReverse,
            { flex: 1 },
          ]}>
          <BaseText
            variant={TextVariant.M}
            weight={TextWeight.Bold}
            color={'primary'}>
            {t('visit')}
          </BaseText>
          <SendIcon
            width={18}
            height={18}
            style={isRTL ? { transform: [{ rotate: '270deg' }] } : {}}
          />
        </TouchableOpacity>
      </View>
    );
  };

  const renderHeader = () => {
    return (
      <View>
        <View style={[layout.colVCenter, gutters.paddingHorizontal_16]}>
          <View style={[layout.row, gutters.columnGap_5]}>
            <View style={[layout.col, layout.flex_1]}>
              <BaseText variant={TextVariant.M}>{t('city')}</BaseText>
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
                  style={[
                    layout.row,
                    layout.center,
                    layout.justifyBetween,
                    isRTL && layout.rowReverse,
                  ]}>
                  <BaseText
                    variant={TextVariant.M}
                    style={{ fontWeight: '700' }}>
                    {governorate || t('city')}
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
            {governorate && (
              <View style={[layout.col, layout.flex_1]}>
                <BaseText variant={TextVariant.M}>{t('area')}</BaseText>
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
                    style={[
                      layout.row,
                      layout.center,
                      layout.justifyBetween,
                      isRTL && layout.rowReverse,
                    ]}>
                    <BaseText
                      variant={TextVariant.M}
                      style={{ fontWeight: '700' }}>
                      {area || t('area')}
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
            )}
          </View>

          <View
            style={[
              layout.rowHCenter,
              layout.fullWidth,
              layout.justifyBetween,
              gutters.marginVertical_20,
              isRTL && layout.rowReverse,
            ]}>
            <View style={[layout.width75]}>
              <BaseText variant={TextVariant.M} color={'gray500'}>
                {t('open_on_weekends')}
              </BaseText>
            </View>
            <View style={isRTL ? { transform: [{ rotate: '180deg' }] } : {}}>
              <ToggleSwitch
                isOn={openBranchesStatus}
                circleColor={openBranchesStatus ? '#f4f3f4' : '#006A73'}
                size={'medium'}
                trackOnStyle={{
                  backgroundColor: '#006A73',
                  borderWidth: 1,
                  borderColor: '#006A73',
                }}
                thumbOnStyle={{
                  backgroundColor: '#C3D72D',
                  borderWidth: 1,
                  borderColor: '#C3D72D',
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
          </View>
          <View
            style={[
              layout.row,
              gutters.columnGap_5,
              layout.fullWidth,
              layout.itemsCenter,
              gutters.marginBottom_16,
              isRTL && layout.rowReverse,
            ]}>
            <PhoneIcon width={moderateScale(18)} height={moderateScale(18)} />
            <BaseText
              variant={TextVariant.M}
              color={'gray500'}
              textAlign={'left'}>
              {t('help')}
            </BaseText>
            <TouchableOpacity
              onPress={() => {
                Linking.openURL(`tel:${17317}`).catch(console.error);
              }}>
              <BaseText
                variant={TextVariant.M}
                textAlign={'left'}
                color={'primary'}
                style={[fonts.textUnderLine, fonts.bold]}>
                {t('call')}
              </BaseText>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeScreen title={t('title')} displayBackIcon>
      <ScrollView
        onScroll={handleScroll}
        scrollEventThrottle={400}
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={() => {
              fetchData(0, {
                openOnWeekend: openBranchesStatus,
                Lat: userLocation?.lat,
                Lng: userLocation?.lng,
                city: governorate,
                area,
                size: 5,
              });
            }}
          />
        }>
        {renderHeader()}
        {branchesList?.content?.map((item: Branch, index) => (
          <View key={`branch${item?.branchID?.toString() ?? index}`}>
            {renderItem(item)}
          </View>
        ))}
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
        <BottomSheetScrollView style={[common.roundTopBox20, layout.flex_1]}>
          <CombinedHeaderLayout
            isLoading={false}
            handleClose={() => {
              selectCityRef.current?.close();
            }}
            actionText={t('city')}>
            {isLoading ? (
              <ActivityIndicator size={'large'} />
            ) : (
              <SelectAreaCity
                onChange={value => {
                  if (value) {
                    setGovernorate(value);
                    setArea(undefined);
                    setTimeout(() => {
                      selectCityRef.current?.close();
                    }, 1300);
                  }
                }}
                options={citiesList ?? []}
                defaultValue={governorate}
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
        <BottomSheetScrollView style={[common.roundTopBox20, layout.flex_1]}>
          <CombinedHeaderLayout
            isLoading={false}
            handleClose={() => {
              selectAreaRef.current?.close();
            }}
            actionText={t('area')}>
            <SelectAreaCity
              onChange={value => {
                if (value) {
                  setArea(value);
                  setTimeout(() => {
                    selectAreaRef.current?.close();
                  }, 1300);
                }
              }}
              defaultValue={area}
              options={selectedAreaS ?? []}
            />
          </CombinedHeaderLayout>
        </BottomSheetScrollView>
      </BottomSheetContainer>
    </SafeScreen>
  );
};

export default BranchLocatorScreen;
