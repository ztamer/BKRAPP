import { sortByPrefixAndNumber } from '@/helpers/utils';
import { useLanguageOrientation } from './useLanguageOrientation';
import { getMerchantBranchDetailsSelector } from '@/store/localStore/merchantStore/selectors';
import { MerchantBranchDetails } from '@/types/schemas/merchant';
import { useSelector } from 'react-redux';
import React, { RefObject, useRef, useState } from 'react';
import { BaseText } from '@/components/atoms';
import { TextWeight } from '@/components/atoms/BaseText/BaseText';
import { CloseIcon } from '@/components/atoms/Icons';
import { BottomSheetContainer } from '@/components/template';
import { Modals } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import SelectMerchantLevel from '@/screens/MerchantDetails/MerchantDetailsComponents/SelectMerchantLevel';
import { BottomSheetModal, BottomSheetScrollView } from '@gorhom/bottom-sheet';
import { ScrollView, View } from 'react-native';
import { useTheme } from '@/theme';
import { useTranslation } from 'react-i18next';
import SelectComponent from '@/components/molecules/Select';

const useMerchantSelects = ({
  scrollViewRef,
}: {
  scrollViewRef: RefObject<ScrollView>;
}) => {
  const { isRTL } = useLanguageOrientation();
  const { common, layout, gutters } = useTheme();
  const { t } = useTranslation(['loan', 'merchant', 'common', 'filter']);

  const educationLevelSheetRef = useRef<BottomSheetModal>(null);
  const gradeBottomSheetRef = useRef<BottomSheetModal>(null);

  const [selectedCurriculum, setSelectedCurriculum] = useState<string>();
  const [selectedAcademicYear, setSelectedAcademicYear] = useState<string>();

  const merchantBranchDetails: MerchantBranchDetails | null = useSelector(
    getMerchantBranchDetailsSelector,
  );

  const curriculums =
    merchantBranchDetails?.curriculumConfig
      ?.map?.(curriculum => ({
        key: curriculum.id,
        value: isRTL ? curriculum.nameAr : curriculum.nameEn,
      }))
      ?.sort((a, b) => sortByPrefixAndNumber(a.value, b.value)) ?? [];

  const academicYears = merchantBranchDetails?.curriculumConfig
    ?.find(
      curriculum =>
        selectedCurriculum &&
        (isRTL
          ? curriculum.nameAr === selectedCurriculum
          : curriculum.nameEn === selectedCurriculum),
    )
    ?.merchantConfig?.map(academicYear => ({
      key: academicYear.id,
      value: isRTL
        ? academicYear.academicYear.nameAr
        : academicYear.academicYear.nameEn,
    }))
    ?.sort((a, b) => sortByPrefixAndNumber(a.value, b.value));

  const selectedAcademicLevel = merchantBranchDetails?.curriculumConfig
    ?.find(
      curriculum =>
        selectedCurriculum &&
        (isRTL
          ? curriculum.nameAr === selectedCurriculum
          : curriculum.nameEn === selectedCurriculum),
    )
    ?.merchantConfig?.find(
      academicYear =>
        selectedAcademicYear &&
        (isRTL
          ? academicYear.academicYear.nameAr === selectedAcademicYear
          : academicYear.academicYear.nameEn === selectedAcademicYear),
    );

  const selects = (
    <>
      {curriculums && (
        <SelectComponent
          label={t('OrganizationDetails.Academic_Levels')}
          placeholder={t('loan:education_level')}
          value={selectedCurriculum}
          onPress={() => educationLevelSheetRef.current?.present()}
        />
      )}
      <View style={[layout.col, layout.flex_1]}>
        {academicYears && (
          <SelectComponent
            label={t('OrganizationDetails.School_year')}
            placeholder={t('school_year')}
            value={selectedAcademicYear}
            onPress={() => gradeBottomSheetRef?.current?.present()}
          />
        )}
      </View>
    </>
  );

  const bottomSheets = (
    <>
      <BottomSheetContainer
        name={Modals.EDUCATION_LEVEL_SELECTION}
        ref={educationLevelSheetRef}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={() =>
          educationLevelSheetRef &&
          educationLevelSheetRef.current &&
          educationLevelSheetRef.current.close()
        }
        snapPoints={['50%']}>
        <View
          style={[
            gutters.paddingHorizontal_20,
            gutters.paddingTop_20,
            layout.row,
            layout.justifyBetween,
            { flexDirection: isRTL ? 'row-reverse' : 'row' },
          ]}>
          <BaseText
            weight={TextWeight.Bold}
            textAlign={isRTL ? 'right' : 'left'}
            style={[{ fontSize: moderateScale(24) }]}>
            {t('merchant:select_edu_level')}
          </BaseText>
          <View style={[{ alignSelf: 'center' }]}>
            <CloseIcon
              height={moderateScale(20)}
              width={moderateScale(20)}
              onPress={() => educationLevelSheetRef.current?.close()}
              style={[layout.center]}
            />
          </View>
        </View>

        <BottomSheetScrollView style={[common.roundTopBox20, layout.flex_1]}>
          <SelectMerchantLevel
            defaultValue={selectedCurriculum}
            onChange={value => {
              setSelectedCurriculum(value);
              setSelectedAcademicYear('');
              setTimeout(() => {
                educationLevelSheetRef.current?.close();
              }, 1500);
            }}
            options={curriculums ?? []}
          />
        </BottomSheetScrollView>
      </BottomSheetContainer>
      <BottomSheetContainer
        name={Modals.GRADE_SELECTION}
        ref={gradeBottomSheetRef}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={() =>
          gradeBottomSheetRef &&
          gradeBottomSheetRef.current &&
          gradeBottomSheetRef.current.close()
        }
        snapPoints={['50%']}>
        <View
          style={[
            gutters.paddingHorizontal_20,
            gutters.paddingTop_20,
            layout.row,
            layout.justifyBetween,
            { flexDirection: isRTL ? 'row-reverse' : 'row' },
          ]}>
          <BaseText
            weight={TextWeight.Bold}
            textAlign={isRTL ? 'right' : 'left'}
            style={[{ fontSize: moderateScale(24) }]}>
            {t('merchant:select_grade')}
          </BaseText>
          <View style={[{ alignSelf: 'center' }]}>
            <CloseIcon
              height={moderateScale(20)}
              width={moderateScale(20)}
              onPress={() => gradeBottomSheetRef.current?.close()}
              style={[layout.center]}
            />
          </View>
        </View>
        <BottomSheetScrollView
          style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
          <SelectMerchantLevel
            defaultValue={selectedAcademicYear}
            onChange={value => {
              setSelectedAcademicYear(value);
              setTimeout(() => {
                gradeBottomSheetRef.current?.close();
                scrollViewRef.current?.scrollToEnd({ animated: true });
              }, 1500);
            }}
            options={academicYears ?? []}
          />
        </BottomSheetScrollView>
      </BottomSheetContainer>
    </>
  );

  return {
    selectedAcademicLevel,
    merchantBranchDetails,
    selectedCurriculum,
    selectedAcademicYear,
    bottomSheets,
    selects,
  };
};

export default useMerchantSelects;
