import { getLoanSupportingDocs } from '@/store/localStore/loanStore/action';
import {
  getLoanRequestSelector,
  loanSupportingDocsSelector,
} from '@/store/localStore/loanStore/selectors';
import { SupportingDocument } from '@/store/localStore/loanStore/types';
import { useTheme } from '@/theme';
import { Loan } from '@/types/schemas/loan';
import { FC, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { SectionList, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import SingleSupportingDocItem from './SingleSupportingDocItem';
import AccordionWithButton from '@/components/organism/AccordionWithButton';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

const SupportingDocs: FC = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation(['loan']);
  const { gutters, fonts, layout } = useTheme();
  const { isRTL } = useLanguageOrientation();

  const currentLoanRequest: Loan = useSelector(getLoanRequestSelector);
  const loanSupportingDocs = useSelector(loanSupportingDocsSelector);

  useEffect(() => {
    if (currentLoanRequest?.transactionRef)
      dispatch(
        getLoanSupportingDocs({
          referenceNumber: currentLoanRequest?.transactionRef,
        }),
      );
  }, [currentLoanRequest?.transactionRef]);

  const filtredSupportingDocs = (() => {
    if (!loanSupportingDocs) return [];
    if (
      loanSupportingDocs?.filter(doc => doc.metaData.source === 'ENHANCEMENT')
        .length > 0
    ) {
      return loanSupportingDocs.filter(
        doc => doc.metaData.source === 'ENHANCEMENT',
      );
    }
    return loanSupportingDocs;
  })();

  const groupedSupportingDocs = (() => {
    const suppDocs = filtredSupportingDocs ?? [];

    const grouped = suppDocs.reduce(
      (acc: Record<string, SupportingDocument[]>, doc: SupportingDocument) => {
        const { category } = doc.metaData;
        if (!acc[category]) {
          acc[category] = [];
        }
        acc[category].push(doc);
        return acc;
      },
      {},
    );

    return Object.entries(grouped).map(([category, docs]) => ({
      title: category,
      data: docs,
    }));
  })();

  if (groupedSupportingDocs.length > 0) {
    return (
      <AccordionWithButton
        label={t('LOAN_SUPPORTING_DOCS')}
        defaultOpen
        customStyles={[
          gutters.paddingVertical_30,
          gutters.paddingHorizontal_20,
        ]}>
        <SectionList
          style={[layout.fullWidth]}
          sections={groupedSupportingDocs}
          keyExtractor={item => item.id}
          renderItem={({ item, index }) => (
            <SingleSupportingDocItem supportingDoc={item} key={index} />
          )}
          ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
          renderSectionHeader={({ section: { title } }) => (
            <View
              style={[gutters.marginVertical_20, isRTL && layout.rowReverse]}>
              <Text style={[fonts.bold, fonts.size_16]}>
                {t(`supporting_documents.categories.${title}`, title)}
              </Text>
            </View>
          )}
        />
      </AccordionWithButton>
    );
  }

  return null;
};

export default SupportingDocs;
