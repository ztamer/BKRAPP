import { BaseButton } from '@/components/atoms';
import { CalendarIconYellow, CancelIcon } from '@/components/atoms/Icons';
import EnhanceLoanBottomSheet from '@/components/organism/BottomSheets/EnhanceLoanBottomSheet';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { Pages } from '@/enums/Pages';
import { OnboardingForms, Workflows } from '@/enums/Workflows';
import { moderateScale } from '@/helpers/dim';
import { formatCurrency } from '@/helpers/utils';
import useBlockNavigation from '@/hooks/useBlockNavigation';
import useTimeout from '@/hooks/useTimeout';
import { getCalculatorSelector } from '@/store/localStore/loanStore/selectors';
import { FactorType } from '@/store/localStore/loanStore/types';
import { getSelectedMerchantSelector } from '@/store/localStore/merchantStore/selectors';
import { getCurrentStepSelector } from '@/store/localStore/userIdentityStore/selectors';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { MerchantBranchAcademicYearDto } from '@/types/schemas/merchant';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import LottieView from 'lottie-react-native';
import { useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Modal,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

const CongratsScreen = ({ navigation }: AppScreenProps<Pages.CONGRATS>) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const setTimeout = useTimeout();
  const [isVisible, setIsVisible] = useState(true);
  const { layout, common, gutters, fonts, images } = useTheme();
  const ref = useRef<BottomSheetModal>(null);

  const enhanceBottomSheetRef = useRef<BottomSheetModal>(null);

  const task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const currentOnboardingStep = useSelector(getCurrentStepSelector);
  const { releaseNavigation } = useBlockNavigation(
    currentOnboardingStep === OnboardingForms.CONGRATULATION_SCREEN_MOBILE,
  );
  const levelDetails: MerchantBranchAcademicYearDto = useSelector(
    getSelectedMerchantSelector,
  );
  const calculatorConfigSelecor = useSelector(getCalculatorSelector);

  const formulasMapper = calculatorConfigSelecor?.formulas?.reduce?.(
    (map: any, formula: any) => {
      return {
        ...map,
        [formula.name]: formula.value,
      };
    },
    {},
  );

  const factorMapper: { [key: string]: string } =
    calculatorConfigSelecor?.factors?.reduce?.((map: any, factor) => {
      if (factor.type === FactorType.UniqueValueFactor) {
        return {
          ...map,
          [factor.name]: factor?.value,
        };
      }
      return map;
    }, {});

  const factorIntervalMapper = calculatorConfigSelecor?.factors?.reduce?.(
    (map: any, factor: any) => {
      return {
        ...map,
        [factor.name]: factor,
      };
    },
    {},
  );

  const payload = {
    os_version: Platform.Version,
    os_type: Platform.OS,
    form_school_name: levelDetails?.merchantName,
    form_school_year: levelDetails?.academicYear?.nameEn,
    academic_year_id: levelDetails?.tuitionFees?.id,
    merchant_branch_id: levelDetails?.id,
    form_marital_status: task?.data?.form_marital_status || '',
    form_email: task?.data?.form_email || '',
    form_age: task?.data?.form_age?.toString() || '',
    form_employment_type: task?.data?.form_employment_type || 'S',
    form_first_name: task?.data?.form_first_name || '',
    approved_amount: task?.data?.approved_amount,
    plan: task?.data?.plan || false,
    form_street: task?.data?.form_street || '',
    form_governorate: task?.data?.form_governorate || '',
    form_police_station: task?.data?.form_police_station || '',
    school_fees: Number(task?.data?.principal_approved_amount),
    requested_amount: task?.data?.requested_amount,
    processInstanceId: task?.processInstanceId || '',
    selectPayload: {
      processInstanceId: task?.processInstanceId || '',
      requestAmount: Number(task?.data?.school_fees),
    },
    admin_fees: factorMapper?.FEES_PERCENTAGE,
    requested_min_value: factorIntervalMapper?.LA.startValue,
    interest_rate: factorMapper?.TI,
    formula: formulasMapper && formulasMapper['Education Simulator'],
    principal_approved_amount: task?.data?.principal_approved_amount,
  };

  const selectPaymentPlan = () => {
    releaseNavigation();
    dispatch(
      BusinessProcessModule.actions.continueProcessAction({
        processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
        request: {
          additionalData: {
            ...payload,
            plan: 'true',
          },
        },
        queryParams: {
          processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
          taskId: task?.taskId,
        },
        id: task?.taskId,
      }),
    );

    setTimeout(() => {
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN);
    }, 500);
  };

  const presentEnhanceBottomSheet = () => {
    enhanceBottomSheetRef.current?.present();
  };

  const openEnhance = () => {
    releaseNavigation();
    dispatch(
      BusinessProcessModule.actions.continueProcessAction({
        processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
        request: {
          additionalData: {
            ...payload,
            plan: 'false',
          },
        },
        queryParams: {
          processKey: Workflows.FAB_ONBOARDING_WORKFLOW,
          taskId: task.taskId,
        },
        id: task.taskId,
      }),
    );
    enhanceBottomSheetRef.current?.close();

    setTimeout(() => {
      navigation.navigate(Pages.LOAN_SIMULATION_SCREEN);
    }, 500);
  };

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
        alignItems: 'center',
      }}>
      <TouchableOpacity style={styles.circleButton}>
        <CancelIcon />
      </TouchableOpacity>

      <View style={[layout.center, gutters.marginTop_50]}>
        <LottieView
          autoPlay
          source={images.animations.successPlant}
          style={{ width: moderateScale(300), height: moderateScale(250) }}
          speed={1.5}
        />
      </View>
      <Modal visible={isVisible} animationType={'none'} transparent>
        <LottieView
          autoPlay
          source={images.animations.confetti}
          style={{
            width: moderateScale(350),
            height: moderateScale(900),
          }}
          speed={1.5}
        />
      </Modal>

      <BottomSheetContainer
        name={'CONGRATS_MODAL'}
        ref={ref}
        index={0}
        backDropColor={''}
        disablePanDownToClose
        handleComponent={() => null}
        onDismiss={() => ref?.current?.close()}
        snapPoints={['70%']}>
        <BottomSheetView
          style={[
            layout.crop,
            common.roundTopBox20,
            layout.flex_1,
            { zIndex: 1 },
          ]}>
          <CombinedHeaderLayout
            closeIconStyle={{ display: 'none' }}
            isLoading={false}
            headerTextStyle={{
              flexWrap: 'nowrap',
              paddingTop: moderateScale(15),
              width: moderateScale(330),
            }}
            handleClose={() => {
              ref?.current?.close();
            }}
            actionText={t('congrats_screen.pre_approved_amount_success', {
              username: task?.data?.form_first_name ?? '',
            })}>
            <View style={{ marginLeft: moderateScale(40), width: '100%' }}>
              <Text style={[gutters.marginTop_20, { color: '#565656' }]}>
                {t('congrats_screen.pre_approved_amount')}
              </Text>

              <View style={[layout.row, { gap: 7, alignItems: 'center' }]}>
                <Text style={[fonts.bold, { fontSize: moderateScale(44) }]}>
                  {formatCurrency(
                    parseFloat(
                      (task?.data?.principal_approved_amount as string) ?? 0,
                    ),
                    true,
                  )}
                </Text>
                <Text style={[fonts.bold, fonts.size_16, gutters.marginTop_20]}>
                  EGP
                </Text>
              </View>

              <Text
                style={[
                  { color: '#565656', lineHeight: moderateScale(24) },
                  fonts.size_16,
                  gutters.marginTop_10,
                  { width: moderateScale(330) },
                ]}>
                {t('congrats_screen.full_loan_amount_description')}
              </Text>
            </View>
            <View
              style={[layout.fullWidth, layout.center, gutters.marginTop_30]}>
              <BaseButton
                labelStyle={{ color: '#C3D72D' }}
                type={'darkPrimary'}
                leftIcon={<CalendarIconYellow />}
                width={moderateScale(350)}
                onPress={selectPaymentPlan}
                label={'Select Payment Plan'}
              />
            </View>
            <View style={styles.container}>
              <View style={styles.line} />
              <Text style={styles.text}>Or</Text>
              <View style={styles.line} />
            </View>

            <Text
              style={[
                {
                  color: '#565656',
                },
                fonts.size_16,
              ]}>
              {t('congrats_screen.full_loan_amount')}
            </Text>

            <BaseButton
              type={'primaryLight'}
              width={moderateScale(350)}
              style={[gutters.marginTop_10]}
              onPress={presentEnhanceBottomSheet}
              label={'Enhance Loan Amount'}
            />
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>

      <EnhanceLoanBottomSheet
        ref={enhanceBottomSheetRef}
        openEnhance={openEnhance}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 10,
    marginHorizontal: 20,
  },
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
    position: 'absolute',
    top: 20,
    right: 20,
  },
  closeText: {
    fontSize: 30,
    color: 'black',
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: 'lightgray',
  },
  text: {
    marginHorizontal: 20,
    fontSize: 16,
    color: 'gray',
  },
});

export default CongratsScreen;
