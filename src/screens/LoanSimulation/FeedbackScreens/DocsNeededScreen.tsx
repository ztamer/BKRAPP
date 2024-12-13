import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import PoorSupportingDocsBottomSheet from '@/components/organism/BottomSheets/PoorSupportingDocuments';
import FeedbackScreen from '@/components/template/FeedbackScreen/FeedbackScreen';
import { IllustrationName } from '@/enums/Illustration';
import { Pages } from '@/enums/Pages';
import useBlockNavigation from '@/hooks/onboarding/useBlockNavigation';
import useBottomTabToggle from '@/hooks/useBottomTabToggle';
import useTimeout from '@/hooks/useTimeout';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';
import useRequestDetailsMethods from '../RequestDetailsStatus/hooks/useRequestDetailsMethods';
import { Task } from '@retail/rise-frontend-state-management/lib/modules/business-process/types';
import { useSelector } from 'react-redux';
import { BusinessProcessModule } from '@retail/rise-frontend-state-management';
import { LoanRequest } from '@/types/schemas/loan';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';

export const BulletPoint = () => (
  <View style={styles.pointContainer}>
    <View style={styles.point} />
  </View>
);

const DocsNeededScreen = ({
  navigation,
}: AppScreenProps<Pages.LOAN_SUPPORTING_DOCUMENT_SCREEN>) => {
  const { t } = useTranslation(['common', 'process']);
  const setTimeout = useTimeout();
  const { images, gutters, layout, fonts, colors } = useTheme();
  const { releaseNavigation } = useBlockNavigation(true);
  useBottomTabToggle({ navigation });
  const onSkipUploadSuccess = () => {
    releaseNavigation();
    setTimeout(() => {
      navigation.replace(Pages.LOAN_SIMULATION_SCREEN, {
        previousScreenName: t(
          'process:LIME_BRANCH.LOAN_SUPPORTING_DOCS_MODAL.title',
        ),
        isDoneEnhancingPoor: true,
      });
    }, 500);
  };
  const { skipUpload } = useRequestDetailsMethods({ onSkipUploadSuccess });

  const supportingDocumentsRef = useRef<BottomSheetModal>(null);

  const task: Task = useSelector(BusinessProcessModule.selectors.taskSelector);
  const loanRequest: LoanRequest | undefined = useSelector(
    getLoanRequestSelector,
  );

  const shouldSkipUpload =
    task?.data?.calculated_income !== undefined
      ? task?.data?.calculated_income === 'true'
      : loanRequest?.incomes?.length !== 0;

  const openBottomSheet = () => {
    supportingDocumentsRef.current?.present();
  };

  const openEnhance = () => {
    releaseNavigation();
    supportingDocumentsRef.current?.close();
    setTimeout(() => {
      navigation.replace(Pages.LOAN_SIMULATION_SCREEN, {
        isDoneEnhancingPoor: true,
        previousScreenName: t(
          'common:poor_enhancement_needed_screen.modal.action1',
        ),
      });
    }, 500);
  };

  return (
    <>
      <FeedbackScreen
        cancelText={t('common:poor_enhancement_needed_screen.close')}
        cancelAction={() => {
          releaseNavigation();
          setTimeout(() => {
            navigation.replace(Pages.HOME_SCREEN);
          }, 500);
        }}
        bgColor={colors.primaryLimeLight}
        title={t('common:poor_enhancement_needed_screen.title')}
        image={
          images.illustration[IllustrationName.SUPPORTING_DOCUMENTS_NEEDED]
        }
        actions={
          <View
            style={[
              layout.fullWidth,
              layout.justifyBetween,
              layout.itemsCenter,
              gutters.rowGap_10,
            ]}>
            <BaseButton
              label={t('common:poor_enhancement_needed_screen.action1')}
              withShadow
              labelStyle={{ color: colors.primaryLight }}
              width={'100%'}
              type={'darkPrimary'}
              onPress={openBottomSheet}
            />
            {shouldSkipUpload && (
              <BaseButton
                type={'primaryLight'}
                label={t('common:poor_enhancement_needed_screen.action2')}
                width={'100%'}
                onPress={skipUpload}
              />
            )}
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
          <BaseText
            variant={TextVariant.M}
            style={fonts.alignCenter}
            color={'gray500'}>
            {t('common:poor_enhancement_needed_screen.body.section1')}
          </BaseText>
        </View>
      </FeedbackScreen>

      <PoorSupportingDocsBottomSheet
        ref={supportingDocumentsRef}
        onPress={openEnhance}
      />
    </>
  );
};

const styles = StyleSheet.create({
  pointContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 25,
    width: 25,
  },
  point: {
    height: 4,
    width: 4,
    borderRadius: 50,
    backgroundColor: 'black',
  },
});

export default DocsNeededScreen;
