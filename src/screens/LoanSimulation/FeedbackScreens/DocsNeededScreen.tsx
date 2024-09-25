import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import FeedbackScreen from '@/components/template/FeedbackScreen/FeedbackScreen';
import { IllustrationName } from '@/enums/Illustration';
import { Modals, Pages } from '@/enums/Pages';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { StyleSheet, View } from 'react-native';

export const BulletPoint = () => (
  <View style={styles.pointContainer}>
    <View style={styles.point} />
  </View>
);

const DocsNeededScreen =
  ({}: AppScreenProps<Pages.LOAN_SUPPORTING_DOCUMENT_SCREEN>) => {
    const { t } = useTranslation('common');
    const { images, gutters, layout, fonts, colors, common } = useTheme();

    const supportingDocumentsRef = useRef<BottomSheetModal>(null);

    const openBottomSheet = () => {
      supportingDocumentsRef.current?.present();
    };

    const openEnhance = () => {};

    return (
      <>
        <FeedbackScreen
          cancelText={t('enhancement_needed_screen.close')}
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

        <BottomSheetContainer
          name={Modals.SUPPORTING_DOCUMENTS}
          ref={supportingDocumentsRef}
          handleComponent={() => null}
          enableDismissOnClose
          onDismiss={() => supportingDocumentsRef.current?.close()}
          snapPoints={['45%']}>
          <BottomSheetView
            style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
            <CombinedHeaderLayout
              isLoading={false}
              handleClose={() => {
                supportingDocumentsRef.current?.close();
              }}
              actionText={t('enhancement_needed_screen.modal.title')}>
              <View
                style={[
                  layout.justifyBetween,
                  gutters.rowGap_15,
                  { height: '82%' },
                ]}>
                <View>
                  <BaseText color={'gray500'} style={fonts.size_16}>
                    {t('enhancement_needed_screen.modal.body.section1')}
                  </BaseText>
                </View>

                <View style={[gutters.rowGap_10]}>
                  <BaseText weight={TextWeight.Bold} style={fonts.size_16}>
                    {t('enhancement_needed_screen.modal.body.section2')}
                  </BaseText>
                  <View style={[gutters.paddingHorizontal_10]}>
                    <View style={[layout.fullWidth, layout.row]}>
                      <BulletPoint />
                      <BaseText color={'gray500'} style={fonts.size_16}>
                        {t('enhancement_needed_screen.modal.body.section3')}
                      </BaseText>
                    </View>
                    <View style={[layout.fullWidth, layout.row]}>
                      <BulletPoint />
                      <BaseText color={'gray500'} style={fonts.size_16}>
                        {t('enhancement_needed_screen.modal.body.section4')}
                      </BaseText>
                    </View>
                  </View>
                </View>

                <View>
                  <BaseButton
                    label={t('enhancement_needed_screen.modal.action1')}
                    withShadow
                    labelStyle={{ color: colors.primaryLight }}
                    width={'100%'}
                    type={'darkPrimary'}
                    onPress={openEnhance}
                  />
                </View>
              </View>
            </CombinedHeaderLayout>
          </BottomSheetView>
        </BottomSheetContainer>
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
