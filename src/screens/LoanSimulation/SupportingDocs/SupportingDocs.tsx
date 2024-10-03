import { getLoanSupportingDocs } from '@/store/localStore/loanStore/action';
import {
  getLoanRequestSelector,
  loanSupportingDocsSelector,
} from '@/store/localStore/loanStore/selectors';
import { SupportingDocument } from '@/store/localStore/loanStore/types';
import { useTheme } from '@/theme';
import { Loan } from '@/types/schemas/loan';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Animated,
  SectionList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import SingleSupportingDocItem from './SingleSupportingDocItem';
import { DropDownArrowIconRequestDetails } from '@/components/atoms/Icons';
import { isRTL } from '@/helpers/utils';

const SupportingDocs = () => {
  const dispatch = useDispatch();
  const { t } = useTranslation(['loan']);
  const { gutters, fonts, layout } = useTheme();
  const currentLoanRequest: Loan = useSelector(getLoanRequestSelector);
  const loanSupportingDocs = useSelector(loanSupportingDocsSelector);
  const [isExpanded, setIsExpanded] = useState(true);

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
      title: category,
      data: docs,
    }));
  }, [loanSupportingDocs]);
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(rotateAnim, {
      toValue: isExpanded ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isExpanded, rotateAnim]);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    groupedSupportingDocs.length > 0 && (
      <View>
        <View
          style={[
            styles.headerDetails,
            gutters.marginHorizontal_20,
            gutters.marginTop_20,
            isRTL && layout.rowReverse,
          ]}>
          <Text style={styles.header}>{t('LOAN_SUPPORTING_DOCS')}</Text>
          <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
            <Animated.View style={{ transform: [{ rotate }] }}>
              <DropDownArrowIconRequestDetails />
            </Animated.View>
          </TouchableOpacity>
        </View>
        {isExpanded && (
          <View style={[gutters.marginHorizontal_20]}>
            <SectionList
              sections={groupedSupportingDocs}
              keyExtractor={item => item.id}
              renderItem={({ item, index }) => (
                <SingleSupportingDocItem supportingDoc={item} key={index} />
              )}
              ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
              renderSectionHeader={({ section: { title } }) => (
                <View style={[gutters.marginVertical_20]}>
                  <Text style={[fonts.bold, fonts.size_16]}>{title}</Text>
                </View>
              )}
            />
          </View>
        )}
      </View>
    )
  );
};
export default SupportingDocs;

const styles = StyleSheet.create({
  header: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  headerDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
});
