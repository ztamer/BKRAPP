import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import {
  FabBadgeIcon,
  FabFileIcon,
  InfoIcon,
  PositionPinIcon,
} from '@/components/atoms/Icons';
import FeedbackScreen from '@/components/template/FeedbackScreen/FeedbackScreen';
import { IllustrationName } from '@/enums/Illustration';
import { Navigator, Pages } from '@/enums/Pages';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { CurrentUser } from '@/types/schemas/types';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { AuthModule } from '@/store/localStore';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import OriginalSchoolPaymentBottomSheet from '../BottomSheets/OriginalSchoolPaymentBottomSheet';
import { useSelector } from 'react-redux';
import useBottomTabToggle from '@/hooks/useBottomTabToggle';
import SupportingDocsBottomSheet from '../BottomSheets/SupportingDocsBottomSheet';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

const LoanPaymentPlanSuccessScreen = ({
  navigation,
  route,
}: AppScreenProps<Pages.LOAN_PAYMENT_PLAN_SUCCESS_SCREEN>) => {
  const { t } = useTranslation('common');
  const { isRTL } = useLanguageOrientation();
  const { images, gutters, layout, fonts, colors } = useTheme();
  useBottomTabToggle({ navigation });
  const { isDelinquent, hasUpdatedAddress, userName } = route.params;

  const originalSchoolPaymentRef = useRef<BottomSheetModal>(null);
  const supportingDocsRef = useRef<BottomSheetModal>(null);

  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );

  const navigateToMerchantBranch = () => {
    navigation.navigate(Navigator.PROFILE, {
      screen: Pages.BRANCH_LOCATOR_SCREEN,
    });
  };

  const navigateToHome = () => {
    navigation.navigate(Pages.HOME_SCREEN);
  };

  const openBottomSheet = () => {
    originalSchoolPaymentRef.current?.present();
  };

  const openSupportingDocsBottomSheet = () => {
    supportingDocsRef.current?.present();
  };

  return (
    <>
      <FeedbackScreen
        flexGrow={0.7}
        title={t('loan_plan_success_screen.title')}
        image={images.illustration[IllustrationName.ONBOARDING_SUCCESS]}
        actions={
          <View
            style={[
              layout.fullWidth,
              layout.justifyBetween,
              layout.itemsCenter,
              gutters.rowGap_10,
            ]}>
            <BaseButton
              label={t('loan_plan_success_screen.action1')}
              withShadow
              leftIcon={
                <PositionPinIcon
                  color={colors.primaryLight}
                  height={20}
                  width={20}
                />
              }
              labelStyle={{ color: colors.primaryLight }}
              width={'100%'}
              type={'darkPrimary'}
              onPress={navigateToMerchantBranch}
            />
            <BaseButton
              type={'primaryLight'}
              label={t('loan_plan_success_screen.action2')}
              width={'100%'}
              onPress={navigateToHome}
            />
          </View>
        }>
        <View
          style={[
            gutters.paddingVertical_15,
            layout.fullWidth,
            layout.justifyBetween,
            layout.itemsCenter,
            gutters.rowGap_15,
          ]}>
          <BaseText variant={TextVariant.M} style={fonts.alignCenter}>
            {`${t('loan_plan_success_screen.body.section1', {
              userName: userName ?? currentUser?.userApp?.user?.firstName,
            })} `}
            <BaseText
              variant={TextVariant.M}
              weight={TextWeight.Bold}
              style={fonts.alignCenter}>
              {`${t('loan_plan_success_screen.body.section2')} `}
            </BaseText>
            {t('loan_plan_success_screen.body.section3')}
          </BaseText>
          <View
            style={[
              gutters.paddingHorizontal_20,
              layout.fullWidth,
              gutters.rowGap_5,
            ]}>
            <View
              style={[
                isRTL ? layout.rowReverse : layout.row,
                layout.fullWidth,
              ]}>
              <FabBadgeIcon style={{ height: 24, width: 20, marginEnd: 5 }} />
              <BaseText weight={TextWeight.Bold} variant={TextVariant.M}>
                {t('loan_plan_success_screen.body.section4')}
              </BaseText>
            </View>
            <View
              style={[
                isRTL ? layout.rowReverse : layout.row,
                layout.fullWidth,
                gutters.gap_5,
              ]}>
              <FabFileIcon style={{ height: 20, width: 20, marginEnd: 5 }} />
              <BaseText weight={TextWeight.Bold} variant={TextVariant.M}>
                {t('loan_plan_success_screen.body.section5')}
              </BaseText>

              <Pressable
                style={[
                  layout.itemsCenter,
                  {
                    height: 25,
                    width: 30,
                    paddingTop: 3,
                  },
                ]}
                onPress={openBottomSheet}>
                <InfoIcon
                  height={15}
                  width={15}
                  color={colors.primaryLimeDark}
                />
              </Pressable>
            </View>

            <View
              style={[
                isRTL ? layout.rowReverse : layout.row,
                layout.fullWidth,
                gutters.gap_5,
              ]}>
              <FabFileIcon style={{ height: 20, width: 20, marginEnd: 5 }} />
              <BaseText weight={TextWeight.Bold} variant={TextVariant.M}>
                {t('loan_plan_success_screen.body.section6')}
              </BaseText>
              <Pressable
                style={[
                  layout.itemsCenter,
                  {
                    height: 25,
                    width: 30,
                    paddingTop: 3,
                  },
                ]}
                onPress={openSupportingDocsBottomSheet}>
                <InfoIcon
                  height={15}
                  width={15}
                  color={colors.primaryLimeDark}
                />
              </Pressable>
            </View>

            {isDelinquent && (
              <View
                style={[
                  isRTL ? layout.rowReverse : layout.row,
                  layout.fullWidth,
                  gutters.gap_5,
                ]}>
                <FabFileIcon style={{ height: 24, width: 24, marginEnd: 5 }} />
                <BaseText weight={TextWeight.Bold} variant={TextVariant.M}>
                  {t('loan_plan_success_screen.body.section7')}
                </BaseText>
              </View>
            )}
            {hasUpdatedAddress && (
              <View
                style={[
                  isRTL ? layout.rowReverse : layout.row,
                  layout.fullWidth,
                  gutters.gap_5,
                ]}>
                <FabFileIcon style={{ height: 24, width: 24, marginEnd: 5 }} />
                <BaseText weight={TextWeight.Bold} variant={TextVariant.M}>
                  {t('loan_plan_success_screen.body.section8')}
                </BaseText>
              </View>
            )}
          </View>
        </View>
      </FeedbackScreen>
      <OriginalSchoolPaymentBottomSheet ref={originalSchoolPaymentRef} />
      <SupportingDocsBottomSheet ref={supportingDocsRef} />
    </>
  );
};

export default LoanPaymentPlanSuccessScreen;
