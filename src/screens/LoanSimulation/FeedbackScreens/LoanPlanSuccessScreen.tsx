import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import {
  FabBadgeIcon,
  FabFileIcon,
  InfoIcon,
  PositionPinIcon,
} from '@/components/atoms/Icons';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import FeedbackScreen from '@/components/template/FeedbackScreen/FeedbackScreen';
import { IllustrationName } from '@/enums/Illustration';
import { Modals, Pages } from '@/enums/Pages';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { CurrentUser } from '@/types/schemas/types';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';
import { useSelector } from 'react-redux';

const LoanPaymentPlanSuccessScreen = ({
  navigation,
}: AppScreenProps<Pages.LOAN_PAYMENT_PLAN_SUCCESS_SCREEN>) => {
  const { t } = useTranslation('common');
  const { images, gutters, layout, fonts, colors, common } = useTheme();

  const originalSchoolPaymentRef = useRef<BottomSheetModal>(null);
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );
  const navigateToMerchantBranch = () => {
    navigation.navigate(Pages.BRANCH_LOCATOR_SCREEN);
  };

  const navigateToHome = () => {
    navigation.navigate(Pages.HOME_SCREEN);
  };

  const openBottomSheet = () => {
    originalSchoolPaymentRef.current?.present();
  };

  return (
    <>
      <FeedbackScreen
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
              userName: currentUser?.userApp?.user?.firstName,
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
            <View style={[layout.row, layout.fullWidth]}>
              <FabBadgeIcon style={{ height: 24, width: 24, marginEnd: 5 }} />
              <BaseText weight={TextWeight.Bold} variant={TextVariant.M}>
                {t('loan_plan_success_screen.body.section4')}
              </BaseText>
            </View>
            <View style={[layout.row, layout.fullWidth, gutters.gap_5]}>
              <FabFileIcon style={{ height: 24, width: 24, marginEnd: 5 }} />
              <BaseText weight={TextWeight.Bold} variant={TextVariant.M}>
                {t('loan_plan_success_screen.body.section5')}
              </BaseText>

              <Pressable
                style={[
                  layout.itemsCenter,
                  {
                    height: 35,
                    width: 30,
                    paddingTop: 3,
                  },
                ]}
                onPress={openBottomSheet}>
                <InfoIcon height={15} width={15} />
              </Pressable>
            </View>
          </View>
        </View>
      </FeedbackScreen>

      <BottomSheetContainer
        name={Modals.ORIGINAL_SCHOOL_PAYMENT}
        ref={originalSchoolPaymentRef}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={() => originalSchoolPaymentRef.current?.close()}
        snapPoints={['25%']}>
        <BottomSheetView
          style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
          <CombinedHeaderLayout
            isLoading={false}
            handleClose={() => {
              originalSchoolPaymentRef.current?.close();
            }}
            actionText={t('loan_plan_success_screen.modal.title')}>
            <View style={[gutters.paddingVertical_10]}>
              <BaseText color={'gray500'} style={fonts.size_16}>
                {t('loan_plan_success_screen.modal.body')}
              </BaseText>
            </View>
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>
    </>
  );
};

export default LoanPaymentPlanSuccessScreen;
