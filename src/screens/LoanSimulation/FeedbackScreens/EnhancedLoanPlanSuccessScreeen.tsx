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
import { Modals, Navigator, Pages } from '@/enums/Pages';
import useBottomTabToggle from '@/hooks/useBottomTabToggle';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Pressable, View } from 'react-native';

const EnhancedLoanPlanSuccessScreeen = ({
  navigation,
}: AppScreenProps<Pages.LOAN_SIMULATION_SCREEN>) => {
  const { t } = useTranslation('common');
  const { images, gutters, layout, fonts, colors, common } = useTheme();
  useBottomTabToggle({ navigation });

  const originalSchoolPaymentRef = useRef<BottomSheetModal>(null);
  const loanSupportingDocumentsRef = useRef<BottomSheetModal>(null);

  const navigateToMerchantBranch = () => {
    navigation.navigate(Navigator.PROFILE, {
      screen: Pages.BRANCH_LOCATOR_SCREEN,
    });
  };

  const navigateToHome = () => {
    navigation.navigate(Pages.HOME_SCREEN);
  };

  const openSchoolPaymentBottomSheet = () => {
    originalSchoolPaymentRef.current?.present();
  };
  const openLoanSupportingDocumentBottomSheet = () => {
    loanSupportingDocumentsRef.current?.present();
  };

  return (
    <>
      <FeedbackScreen
        title={t('loan_success_screen.title', '')}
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
              label={t('loan_success_screen.action1', '')}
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
              label={t('loan_success_screen.action2', '')}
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
            {t('loan_success_screen.body.section1', '')}
            <BaseText
              variant={TextVariant.M}
              weight={TextWeight.Bold}
              style={fonts.alignCenter}>
              {t('loan_success_screen.body.section2', '')}
            </BaseText>
            {t('loan_success_screen.body.section3', '')}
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
                {t('loan_success_screen.body.section4', '')}
              </BaseText>
            </View>
            <View style={[layout.row, layout.fullWidth, gutters.gap_5]}>
              <FabFileIcon style={{ height: 24, width: 24, marginEnd: 5 }} />
              <BaseText weight={TextWeight.Bold} variant={TextVariant.M}>
                {t('loan_success_screen.body.section5', '')}
              </BaseText>
              <Pressable
                style={[
                  layout.itemsCenter,
                  {
                    height: 30,
                    width: 30,
                    paddingTop: 3,
                  },
                ]}
                onPress={openSchoolPaymentBottomSheet}>
                <InfoIcon height={15} width={15} />
              </Pressable>
            </View>
            <View style={[layout.row, layout.fullWidth, gutters.gap_5]}>
              <FabFileIcon style={{ height: 24, width: 24, marginEnd: 5 }} />
              <BaseText weight={TextWeight.Bold} variant={TextVariant.M}>
                {t('loan_success_screen.body.section6', '')}
              </BaseText>
              <Pressable
                style={[
                  layout.itemsCenter,
                  {
                    height: 30,
                    width: 30,
                    paddingTop: 3,
                  },
                ]}
                onPress={openLoanSupportingDocumentBottomSheet}>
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
            actionText={t('loan_success_screen.modal.title', '')}>
            <View style={[gutters.paddingVertical_10]}>
              <BaseText color={'gray500'} style={fonts.size_16}>
                {t('loan_success_screen.modal.body', '')}
              </BaseText>
            </View>
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>

      <BottomSheetContainer
        name={Modals.LOAN_SUPPORTING_DOCUMENTS}
        ref={loanSupportingDocumentsRef}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={() => loanSupportingDocumentsRef.current?.close()}
        snapPoints={['30%']}>
        <BottomSheetView
          style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
          <CombinedHeaderLayout
            isLoading={false}
            handleClose={() => {
              loanSupportingDocumentsRef.current?.close();
            }}
            actionText={t('loan_success_screen.modal_documents.title', '')}>
            <View style={[gutters.paddingVertical_10]}>
              <BaseText color={'gray500'} style={fonts.size_16}>
                {t('loan_success_screen.modal_documents.body', '')}
              </BaseText>
            </View>
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>
    </>
  );
};

export default EnhancedLoanPlanSuccessScreeen;
