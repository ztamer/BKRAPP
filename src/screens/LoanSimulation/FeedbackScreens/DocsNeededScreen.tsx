import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import PoorSupportingDocsBottomSheet from '@/components/organism/BottomSheets/PoorSupportingDocuments';
import FeedbackScreen from '@/components/template/FeedbackScreen/FeedbackScreen';
import { IllustrationName } from '@/enums/Illustration';
import { Pages } from '@/enums/Pages';
import useBlockNavigation from '@/hooks/onboarding/useBlockNavigation';
import useTimeout from '@/hooks/useTimeout';
import { tabNavigatorStyles } from '@/navigators/TabNavigator';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

export const BulletPoint = () => (
  <View style={styles.pointContainer}>
    <View style={styles.point} />
  </View>
);

const DocsNeededScreen = ({
  navigation,
}: AppScreenProps<Pages.LOAN_SUPPORTING_DOCUMENT_SCREEN>) => {
  const { t } = useTranslation('common');
  const setTimeout = useTimeout();
  const { images, gutters, layout, fonts, colors } = useTheme();
  const { releaseNavigation } = useBlockNavigation(true);

  const supportingDocumentsRef = useRef<BottomSheetModal>(null);

  useEffect(() => {
    const hideTab = navigation.addListener('focus', () => {
      navigation.getParent()?.setOptions({
        tabBarStyle: {
          display: 'none',
        },
      });
    });
    return hideTab;
  }, [navigation]);

  useEffect(() => {
    const showTab = navigation.addListener('blur', () => {
      navigation.getParent()?.setOptions({
        tabBarStyle: tabNavigatorStyles.tabBarStyle,
      });
    });
    return showTab;
  }, [navigation]);

  const openBottomSheet = () => {
    supportingDocumentsRef.current?.present();
  };

  const openEnhance = () => {
    releaseNavigation();
    setTimeout(() => {
      navigation.replace(Pages.LOAN_SIMULATION_SCREEN, {
        isDoneEnhancingPoor: true,
      });
    }, 500);
    supportingDocumentsRef.current?.close();
  };

  return (
    <>
      <FeedbackScreen
        cancelText={t('enhancement_needed_screen.close')}
        cancelAction={() => {
          releaseNavigation();
          setTimeout(() => {
            navigation.replace(Pages.HOME_SCREEN);
          }, 500);
        }}
        bgColor={colors.primaryLimeLight}
        title={t('enhancement_needed_screen.title')}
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
              label={t('enhancement_needed_screen.action1')}
              withShadow
              labelStyle={{ color: colors.primaryLight }}
              width={'100%'}
              type={'darkPrimary'}
              onPress={openBottomSheet}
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
          <BaseText
            variant={TextVariant.M}
            style={fonts.alignCenter}
            color={'gray500'}>
            {t('enhancement_needed_screen.body.section1')}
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
