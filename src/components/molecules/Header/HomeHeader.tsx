import React, { useEffect, useRef } from 'react';
import { Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import { useTheme } from '@/theme';
import ImageVariant from '@/components/atoms/ImageVariant/ImageVariant';
import { moderateScale } from '@/helpers/dim';
import { isIOS } from '@/helpers/utils';
import Animated, {
  clamp,
  SharedValue,
  useAnimatedStyle,
} from 'react-native-reanimated';
import {
  CustomNotificationIcon,
  // CustomSearchIcon,
  FeedbackIcon,
} from '@/components/atoms/Icons/customIcons';
import { Modals, Pages } from '@/enums/Pages';
import { useNavigation } from '@react-navigation/native';
import { ApplicationStackParamList } from '@/types/navigation';
import { StackNavigationProp } from '@react-navigation/stack';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import Feedback from './Feedback/Feedback';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import FeedbackSuccess from './Feedback/FeedbackSuccess';
import { useSelector } from 'react-redux';
import { FeedbackModule } from '@/store/localStore';
import { useTranslation } from 'react-i18next';

interface HomeHeaderProps {
  scroll?: SharedValue<number>;
  showSearchBtn?: boolean;
}
const HomeHeader: React.FC<HomeHeaderProps> = ({
  scroll,
  showSearchBtn = true,
}) => {
  const { isUserAuthenticated } = useCurrentUser();
  const isFeedbackSubmittedSuccessfully = useSelector(
    FeedbackModule.selectors.isFeedbackSuccess,
  );

  const stylez = useAnimatedStyle(() => {
    return (
      (scroll && {
        height: clamp(scroll.value - (isIOS ? 105 : 90), 0, 80),
      }) ||
      {}
    );
  });
  const { images, layout, gutters } = useTheme();
  const navigation =
    useNavigation<StackNavigationProp<ApplicationStackParamList>>();

  const { isRTL } = useLanguageOrientation();
  const { t } = useTranslation();
  

  const feedbackRef = useRef<BottomSheetModal>(null);

  useEffect(() => {
    feedbackRef.current?.close();
  }, [isFeedbackSubmittedSuccessfully]);

  return (
    <View
      style={[
        layout.fullWidth,
        layout.absolute,
        layout.top0,
        layout.right0,

        layout.left0,
        isRTL && layout.rowReverse,
        { height: moderateScale(70), zIndex: 2 },
      ]}>
      <Animated.View
        style={[
          layout.absolute,
          layout.fullWidth,
          layout.bottom0,
          { backgroundColor: 'white' },
          stylez,
        ]}
      />
      <View
        style={[
          layout.flex_1,
          layout.row,
          layout.justifyBetween,
          layout.rowHCenter,
          gutters.paddingHorizontal_20,
        ]}>
        <View style={[{ flex: 0.7 }]}>
          <ImageVariant
            source={images.completeLogo}
            resizeMode={'contain'}
            style={[styles.topImage]}
          />
        </View>

        <View
          style={[
            layout.row,
            layout.justifyEnd,
            gutters.columnGap_12,
            { flex: 0.3 },
          ]}>
          <TouchableOpacity
            onPress={() => feedbackRef.current?.present()}
            style={{ elevation: 5 }}>
            <FeedbackIcon
              width={moderateScale(40)}
              height={moderateScale(40)}
            />
          </TouchableOpacity>

          {
            // eslint-disable-next-line react/jsx-no-useless-fragment
            showSearchBtn && <></>
            // ********************** NOTE : ********************
            //   The search button is removed for now , maybe in future updates it will come back :)
            // (
            //   <TouchableOpacity
            //     onPress={() => navigation?.navigate(Pages.SEARCH_SCREEN)}>
            //     <View
            //       style={{
            //         shadowColor: '#000',
            //         shadowOffset: { width: 0, height: 5 },
            //         shadowOpacity: 0.1,
            //         shadowRadius: 5,
            //         elevation: 5,
            //         borderRadius: 50,
            //       }}>
            //       <CustomSearchIcon
            //         width={moderateScale(40)}
            //         height={moderateScale(40)}
            //       />
            //     </View>
            //   </TouchableOpacity>
            // )
            // ********************** END NOTE  ********************
          }
          <TouchableOpacity
            onPress={() => navigation?.navigate(Pages.NOTIFICATION_SCREEN)}
            style={{ elevation: 5 }}>
            <View
              style={{
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 5 },
                shadowOpacity: 0.1,
                shadowRadius: 5,
                elevation: 5,
                borderRadius: 50,
              }}>
              <CustomNotificationIcon
                width={moderateScale(40)}
                height={moderateScale(40)}
              />
            </View>
          </TouchableOpacity>
        </View>
      </View>
      <Modal visible={isFeedbackSubmittedSuccessfully} transparent>
        <FeedbackSuccess />
      </Modal>
      <BottomSheetContainer
        ref={feedbackRef}
        name={Modals.FEEDBACK}
        enableDynamicSizing
        snapPoints={isUserAuthenticated ? ['50%', '55%'] : ['75%', '90%']}>
        <KeyboardAwareScrollView keyboardShouldPersistTaps={'handled'}>
          <CombinedHeaderLayout
            actionText={t('common:contactUs')}
            handleClose={() => {
              feedbackRef.current?.close();
            }}>
            <Feedback />
          </CombinedHeaderLayout>
        </KeyboardAwareScrollView>
      </BottomSheetContainer>
    </View>
  );
};

const styles = StyleSheet.create({
  topImage: {
    height: moderateScale(60),
    width: moderateScale(95),
    resizeMode: 'contain',
  },
});

export default HomeHeader;
