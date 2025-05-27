import { useDispatch, useSelector } from 'react-redux';
import { getCurrentStepSelector } from '@/store/localStore/userIdentityStore/selectors';
import { OnboardingForms } from '@/enums/Workflows';
import { Dispatch, SetStateAction, useEffect } from 'react';
import { LookupModule, UserIdentityModule } from '@/store/localStore';
import { tabNavigatorStyles } from '@/navigators/TabNavigator';
import useBlockNavigation from './useBlockNavigation';
import useOnboardingConstants from './useOnboardingConstants';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { setFinalLoaderAction } from '@/store/localStore/userIdentityStore/action';
import { requestCameraPermission } from '@/helpers/utils';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AppParamList } from '@/types/navigation';
import { Pages } from '@/enums/Pages';

const useOnboarding = (
  setLoanRequestMapper: Dispatch<
    SetStateAction<Record<string, any> | undefined>
  >,
) => {
  const dispatch = useDispatch();
  const navigation =
    useNavigation<
      StackNavigationProp<AppParamList, Pages.LOAN_SIMULATION_SCREEN>
    >();

  const currentOnboardingStep = useSelector(getCurrentStepSelector);

  const termsAndConditionsContent = useSelector(
    UserIdentityModule.selectors.getTermsConditionByNameSelector,
  );
  const continueError = useSelector(
    BusinessProcessModule.selectors.continueProcessErrorSelector,
  );

  const { customEvents, ...constants } =
    useOnboardingConstants(setLoanRequestMapper);
  const { releaseNavigation, blocked } = useBlockNavigation(
    constants.defaultBlockNabigationCondition,
  );

  useEffect(() => {
    if (termsAndConditionsContent) {
      return;
    }

    dispatch(
      UserIdentityModule.actions.getTermsConditionsByNameAction({
        name: 'ACCOUNT REGISTRATION AND USE OLD',
      }),
    );
  }, []);

  useEffect(() => {
    if (
      currentOnboardingStep &&
      currentOnboardingStep !== OnboardingForms.LOAN_SIMULATION_FORM &&
      currentOnboardingStep !== OnboardingForms.CUSTOMER_POOR_ISCORE_UPLOAD_DOCS
    ) {
      setTimeout(() => {
        navigation.getParent()?.setOptions({
          tabBarStyle: {
            display: 'none',
          },
        });
      }, 300);
    }
  }, [navigation, currentOnboardingStep]);

  useEffect(() => {
    const showTab = navigation.addListener('beforeRemove', () => {
      if (blocked) {
        return;
      }
      navigation.getParent()?.setOptions({
        tabBarStyle: tabNavigatorStyles.tabBarStyle,
      });
    });
    return showTab;
  }, [navigation]);

  useEffect(() => {
    dispatch(setFinalLoaderAction(false));
  }, [continueError]);

  useEffect(() => {
    dispatch(
      LookupModule.actions.getGovernorateAction({
        category: 'governorate_list',
        name: 'governorates',
        depth: 1,
      }),
    );
  }, []);

  useEffect(() => {
    if (!constants.isUploadStep) return;

    requestCameraPermission();
  }, [constants.isUploadStep]);

  return {
    customEvents,
    constants,
    releaseNavigation,
  };
};

export default useOnboarding;
