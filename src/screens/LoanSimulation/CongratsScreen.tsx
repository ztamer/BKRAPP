import { BaseButton } from '@/components/atoms';
import {
  BaseText,
  TextVariant,
  TextWeight,
} from '@/components/atoms/BaseText/BaseText';
import { CalendarIconYellow, CancelIcon } from '@/components/atoms/Icons';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import EnhanceLoanBottomSheet from '@/components/organism/BottomSheets/EnhanceLoanBottomSheet';
import { Pages } from '@/enums/Pages';
import { OnboardingForms, Workflows } from '@/enums/Workflows';
import { Dim, moderateScale } from '@/helpers/dim';
import { formatCurrency } from '@/helpers/utils';
import useBlockNavigation from '@/hooks/onboarding/useBlockNavigation';
import useBottomTabToggle from '@/hooks/useBottomTabToggle';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import useTimeout from '@/hooks/useTimeout';
import { getCurrentStepSelector } from '@/store/localStore/userIdentityStore/selectors';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { Task } from '@retail/rise-frontend-state-management/lib/modules/business-process/types';
import LottieView from 'lottie-react-native';
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';

import { useTranslation } from 'react-i18next';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

const CongratsScreen = ({ navigation }: AppScreenProps<Pages.CONGRATS>) => {
  const { t } = useTranslation(['common', 'loan']);
  const dispatch = useDispatch();
  const setTimeout = useTimeout();
  const [isVisible, setIsVisible] = useState(true);
  const { layout, common, gutters, fonts, images, backgrounds } = useTheme();
  useBottomTabToggle({ navigation });
  const { isRTL } = useLanguageOrientation();

  const ref = useRef<BottomSheetModal>(null);
  const amountRef = useRef<string>();
  const enhanceBottomSheetRef = useRef<BottomSheetModal>(null);

  const [isPaymentPlanLoading, setIsPaymentPlanLoading] = useState(false);

  const taskSelector: Task = useSelector(
    BusinessProcessModule.selectors.taskSelector,
  );
  const isTaskLoading: boolean = useSelector(
    BusinessProcessModule.selectors.loadingSelector,
  );
  const continueTaskSelector: Task = useSelector(
    BusinessProcessModule.selectors.continueProcessSelector,
  );
  const currentOnboardingStep = useSelector(getCurrentStepSelector);
  const isCongratsStep =
    currentOnboardingStep === OnboardingForms.CONGRATULATION_SCREEN_MOBILE;
  const { releaseNavigation } = useBlockNavigation(isCongratsStep);

  const task = taskSelector ?? continueTaskSelector;

  useEffect(() => {
    if (!isCongratsStep) {
      setIsPaymentPlanLoading(false);
      setTimeout(() => {
        navigation.navigate(Pages.LOAN_SIMULATION_SCREEN, {
          isDoneScanning: true,
          previousScreenName: t('common:CONGRATULATION_SCREEN_MOBILE'),
        });
      }, 500);
    }
  }, [task]);

  useEffect(() => {
    if (task?.data?.principal_approved_amount) {
      amountRef.current = task.data.principal_approved_amount;
    }
  }, [task?.data?.principal_approved_amount]);

  const selectPaymentPlan = () => {
    releaseNavigation();
    if (
      task?.form &&
      typeof task.form === 'string' &&
      JSON.parse(task.form)?.name ===
        OnboardingForms.CONGRATULATION_SCREEN_MOBILE
    ) {
      setIsPaymentPlanLoading(true);
      const { taskId } = task;
      dispatch(BusinessProcessModule.actions.clearTask());
      dispatch(
        BusinessProcessModule.actions.continueProcessAction({
          processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
          request: {
            additionalData: {
              plan: 'true',
            },
          },
          queryParams: {
            processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
            taskId,
          },
          id: taskId,
        }),
      );
    }
  };

  const presentEnhanceBottomSheet = () => {
    enhanceBottomSheetRef.current?.present();
  };

  const openEnhance = () => {
    releaseNavigation();

    if (
      task?.form &&
      typeof task.form === 'string' &&
      JSON.parse(task.form)?.name ===
        OnboardingForms.CONGRATULATION_SCREEN_MOBILE
    ) {
      const { taskId } = task;
      dispatch(BusinessProcessModule.actions.clearTask());
      dispatch(
        BusinessProcessModule.actions.continueProcessAction({
          processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
          request: {
            additionalData: {
              plan: 'false',
            },
          },
          queryParams: {
            processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
            taskId,
          },
          id: taskId,
        }),
      );
    }

    //TODO: might be not needed anymore after adding useEffect[task]
    setTimeout(() => {
      enhanceBottomSheetRef.current?.close();
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN, {
        isDoneScanning: true,
        previousScreenName: t('common:CONGRATULATION_SCREEN_MOBILE'),
      });
    }, 500);
  };

  //? useLayoutEffect acts as useEffect in the old rn architecture
  useLayoutEffect(() => {
    setTimeout(() => {
      ref.current?.present();
    }, 50);

    setTimeout(() => {
      setIsVisible(false);
    }, 2000);
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: '#E3DAD6',
        position: 'relative',
      }}>
      <TouchableOpacity
        style={styles.circleButton}
        onPress={() => {
          releaseNavigation();
          setTimeout(() => {
            ref?.current?.close();
            navigation?.pop();
          }, 500);
        }}>
        <CancelIcon />
      </TouchableOpacity>
      <View style={[{ flex: 0.3 }]}>
        <LottieView
          autoPlay
          source={images.animations.successPlant}
          style={[layout.fullWidth, layout.fullHeight]}
          speed={1.5}
        />
      </View>
      <Modal visible={isVisible} animationType={'none'} transparent>
        <LottieView
          autoPlay
          source={images.animations.confetti}
          style={{
            width: Dim.getFullWidth(),
            height: Dim.getFullHeight(),
          }}
          speed={1.5}
        />
      </Modal>

      <View
        style={[
          backgrounds.base,
          layout.crop,
          common.roundTopBox40,
          backgrounds.base,
          gutters.padding_20,
          { flex: 0.7 },
        ]}>
        <BaseText variant={TextVariant.XL} weight={TextWeight.Bold}>
          {t('congrats_screen.pre_approved_amount_success', {
            username: task?.data?.form_first_name ?? '',
          })}
        </BaseText>
        <BaseText
          color={'gray500'}
          variant={TextVariant.XM}
          style={[gutters.marginTop_16]}>
          {t('congrats_screen.pre_approved_amount')}
        </BaseText>

        <View
          style={[
            layout.row,
            isRTL && layout.rowReverse,
            {
              gap: 7,
              alignItems: 'center',
            },
          ]}>
          {isTaskLoading ? (
            <SkeletonCard
              height={moderateScale(48)}
              width={moderateScale(120)}
              style={{
                marginTop: 10,
                borderRadius: 12,
              }}
            />
          ) : (
            <>
              <Text style={[fonts.bold, { fontSize: moderateScale(38) }]}>
                {/* eslint-disable-next-line react-compiler/react-compiler*/}
                {formatCurrency(parseFloat(amountRef.current ?? '0'), true)}
              </Text>
              <BaseText
                variant={TextVariant.XM}
                weight={TextWeight.Bold}
                style={[gutters.marginTop_15]}>
                {t('loan:EGP')}
              </BaseText>
            </>
          )}
        </View>

        <BaseText
          color={'gray500'}
          variant={TextVariant.M}
          style={[{ lineHeight: moderateScale(22) }, gutters.marginTop_10]}>
          {t('congrats_screen.full_loan_amount_description')}
        </BaseText>

        <View style={[layout.col, gutters.rowGap_8, gutters.marginTop_30]}>
          <BaseButton
            labelStyle={{ color: '#C3D72D' }}
            type={'darkPrimary'}
            leftIcon={<CalendarIconYellow />}
            onPress={selectPaymentPlan}
            label={'Select Payment Plan'}
            style={[layout.fullWidth]}
            isLoadingWithText={isPaymentPlanLoading}
            disabled={isPaymentPlanLoading}
          />
          <View style={[layout.row, layout.itemsCenter, gutters.columnGap_12]}>
            <View
              style={[layout.flex_1, { height: 1, backgroundColor: '#DEEBED' }]}
            />
            <BaseText variant={TextVariant.XM} color={'gray500'}>
              {t('common:or')}
            </BaseText>
            <View
              style={[layout.flex_1, { height: 1, backgroundColor: '#DEEBED' }]}
            />
          </View>

          <BaseText
            variant={TextVariant.M}
            color={'gray500'}
            style={[fonts.alignCenter]}>
            {t('congrats_screen.full_loan_amount')}
          </BaseText>

          <BaseButton
            type={'primaryLight'}
            style={[layout.fullWidth]}
            onPress={presentEnhanceBottomSheet}
            label={t('enhance_bottom_sheet.title')}
          />
        </View>
      </View>

      <EnhanceLoanBottomSheet
        ref={enhanceBottomSheetRef}
        openEnhance={openEnhance}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  circleButton: {
    alignSelf: 'flex-end',
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#f8f8f8',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.8,
    shadowRadius: 2,
    elevation: 15,
    top: 20,
    right: 20,
    zIndex: 9,
  },
});

export default CongratsScreen;
