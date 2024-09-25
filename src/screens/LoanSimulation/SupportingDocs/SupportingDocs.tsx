import {
  BaseText,
  TextVariant,
  TextWeight,
} from '@/components/atoms/BaseText/BaseText';
import { getLoanSupportingDocs } from '@/store/localStore/loanStore/action';
import {
  getLoanRequestSelector,
  loanSupportingDocsSelector,
} from '@/store/localStore/loanStore/selectors';
import { SupportingDocument } from '@/store/localStore/loanStore/types';
import { useTheme } from '@/theme';
import { Loan } from '@/types/schemas/loan';
import { useEffect, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import SingleSupportingDocItem from './SingleSupportingDocItem';

const SupportingDocs = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation(['loan']);
  const { gutters } = useTheme();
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

  const groupedSupportingDocs = useMemo(() => {
    const suppDocs = loanSupportingDocs ?? [];

    const grouped = suppDocs.reduce(
      (acc: Record<string, SupportingDocument[]>, doc: SupportingDocument) => {
        const { category } = doc;
        if (!acc[category]) {
          acc[category] = [];
        }
        acc[category].push(doc);
        return acc;
      },
      {},
    );

    return Object.entries(grouped).map(([category, docs]) => ({
      category,
      docs,
    }));
  }, [loanSupportingDocs]);

  return (
    groupedSupportingDocs.length > 0 && (
      <View>
        <BaseText
          variant={TextVariant.L}
          weight={TextWeight.Bold}
          style={[gutters.marginBottom_20]}>
          {t('LOAN_SUPPORTING_DOCS')}
        </BaseText>
        {groupedSupportingDocs.map((v, k) => (
          <View key={k} style={[gutters.rowGap_12]}>
            <BaseText variant={TextVariant.M} weight={TextWeight.Bold}>
              {v.category}
            </BaseText>
            {v.docs.map((doc: SupportingDocument, i: number) => (
              <SingleSupportingDocItem supportingDoc={doc} key={i} />
            ))}
          </View>
        ))}
      </View>
    )
  );
};
export default SupportingDocs;
