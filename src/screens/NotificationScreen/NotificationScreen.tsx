/* eslint-disable no-nested-ternary */
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  RefreshControl,
  ScrollView,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useTranslation } from 'react-i18next';
import { Spacer } from '@/components/molecules';
import { moderateScale } from '@/helpers/dim';
import { NotificationCard } from '@/components/organism';
import { NotificationStatus } from '@/components/organism/NotificationCard/NotificationCard';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useDispatch } from 'react-redux';
import { updateAllNotificationsAction } from '@/store/localStore/notificationStore/action';
import { NotificationServices } from '@/store/localStore/notificationStore/service';
import globalApplicationContext from '@/store/globalApplicationContext';
import { LoggerService } from '@platform/rise-frontend-core';
import { debounce } from 'lodash';
import { useNotificationList } from '@/hooks/useNotificationList';
import {
  hideLoaderAction,
  showLoaderAction,
} from '@/store/localStore/globalLoader/action';

const NotificationScreen = ({
  navigation,
}: ApplicationScreenProps<Pages.NOTIFICATION_SCREEN>) => {
  const { layout, images, gutters, fonts } = useTheme();
  const { t } = useTranslation(['home']);
  const { isRTL } = useLanguageOrientation();
  const serviceRef = useRef(new NotificationServices(globalApplicationContext));

  const {
    fetchData,
    fetchNextPage,
    data,
    hasMore,
    isInitialLoading,
    isEmpty,
    isLoading,
  } = useNotificationList();
  const dispatch = useDispatch();
  const [notificationData, setNotificationData] = useState(data?.content);
  const [refreshing, setRefreshing] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);

  // update notification data on change
  useEffect(() => {
    setNotificationData(data?.content);
  }, [data]);

  useEffect(() => {
    isInitialLoading
      ? dispatch(showLoaderAction())
      : dispatch(hideLoaderAction());
  }, [isInitialLoading]);

  const filteredReadNotifications = useMemo(
    () =>
      notificationData.filter(
        notification =>
          notification.notificationStatus === NotificationStatus.READ,
      ),
    [notificationData],
  );

  const filteredUnreadNotifications = useMemo(
    () =>
      notificationData.filter(
        notification =>
          notification.notificationStatus === NotificationStatus.SENT,
      ),
    [notificationData],
  );

  const handleUpdateSingle = (id: number) => {
    const updatedData = notificationData.map(notification =>
      notification.id === id
        ? { ...notification, notificationStatus: NotificationStatus.READ }
        : notification,
    );

    serviceRef?.current
      ?.updateNotification({
        id,
        notificationStatus: NotificationStatus.READ,
      })
      .then(() => {
        setNotificationData(updatedData);
      })
      .catch(error => {
        LoggerService.error(error);
      });
  };

  const debounceFetchMore = debounce(fetchNextPage, 300);
  const handleScroll = ({
    nativeEvent,
  }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { layoutMeasurement, contentOffset, contentSize } = nativeEvent;

    const isBottom =
      layoutMeasurement.height + contentOffset.y >= contentSize.height - 20;
    if (isBottom && hasMore && !isLoading) {
      debounceFetchMore();
      scrollViewRef.current?.scrollTo({
        y: 0,
        animated: true,
      });
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    fetchData(0);
    setRefreshing(false);
  };

  return (
    <SafeScreen title={t('notifications')} displayBackIcon>
      <ScrollView
        ref={scrollViewRef}
        style={[gutters.padding_12]}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        onScroll={handleScroll}>
        {data && data?.content.length > 0 ? (
          <>
            {filteredUnreadNotifications?.length > 0 && (
              <View>
                <View
                  style={[
                    gutters.marginVertical_12,
                    layout.row,
                    layout.justifyBetween,
                    isRTL && layout.rowReverse,
                  ]}>
                  <BaseText
                    variant={TextVariant.XM}
                    weight={TextWeight.Regular}>
                    {`${t('unread')} (${filteredUnreadNotifications.length})`}
                  </BaseText>
                  <TouchableOpacity
                    onPress={() => {
                      dispatch(updateAllNotificationsAction());
                    }}>
                    <BaseText
                      color={'primary'}
                      line={'bottom'}
                      variant={TextVariant.XM}
                      weight={TextWeight.Bold}>
                      {t('mark_all_as_read')}
                    </BaseText>
                  </TouchableOpacity>
                </View>

                <ScrollView
                  showsVerticalScrollIndicator={false}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={[gutters.marginVertical_12]}>
                  {filteredUnreadNotifications.map(item => (
                    <NotificationCard
                      key={`featured-${item.id}`}
                      {...item}
                      notificationStatus={item?.notificationStatus}
                      notificationType={item?.notificationType}
                      onClick={() => {
                        handleUpdateSingle(item.id);
                      }}
                    />
                  ))}
                </ScrollView>
              </View>
            )}

            {filteredReadNotifications?.length > 0 && (
              <View>
                <View style={[gutters.marginVertical_12]}>
                  <BaseText
                    variant={TextVariant.XM}
                    weight={TextWeight.Regular}>
                    {`${t('previous')} (${filteredReadNotifications.length})`}
                  </BaseText>
                </View>

                <ScrollView
                  showsVerticalScrollIndicator={false}
                  showsHorizontalScrollIndicator={false}
                  contentContainerStyle={[gutters.marginVertical_12]}>
                  {filteredReadNotifications.map(item => (
                    <NotificationCard
                      key={`featured-${item.id}`}
                      {...item}
                      notificationStatus={item?.notificationStatus}
                      notificationType={item?.notificationType}
                    />
                  ))}
                </ScrollView>
              </View>
            )}
          </>
        ) : isEmpty ? (
          <View
            style={[gutters.marginHorizontal_20, layout.flex_1, layout.center]}>
            <ImageVariant
              source={images.emptyNotification}
              resizeMode={'contain'}
              style={[layout.itemsCenter]}
            />
            <View
              style={[layout.colVCenter, layout.fullWidth, gutters.rowGap_10]}>
              <BaseText variant={TextVariant.L} weight={TextWeight.Bold}>
                {t('empty_notifications_title')}
              </BaseText>
              <BaseText variant={TextVariant.M} style={[fonts.alignCenter]}>
                {t('empty_notifications_description')}
              </BaseText>
              <BaseButton
                label={t('empty_notifications_action_text')}
                style={[gutters.marginTop_10]}
                onPress={() => navigation.navigate(Pages.HOME_SCREEN)}
                type={'darkPrimary'}
                width={'100%'}
                withShadow
                labelStyle={[{ color: '#C3D72D' }]}
              />
            </View>
            <Spacer height={moderateScale(60)} />
          </View>
        ) : null}
      </ScrollView>
    </SafeScreen>
  );
};

export default NotificationScreen;
