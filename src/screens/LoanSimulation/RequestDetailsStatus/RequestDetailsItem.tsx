import { View, Text, StyleSheet } from 'react-native';
import React from 'react';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { useSelector } from 'react-redux';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';

const RequestDetailsItem = () => {
  const { gutters } = useTheme();
  const currentLoanRequest = useSelector(getLoanRequestSelector);
  const formatDate = (date: any) => {
    //eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const [month, day, year] = date.split('/').map(Number);

    //eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const dateObject = new Date(year, month - 1, day);

    //eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const options: any = { day: 'numeric', month: 'short', year: 'numeric' };

    //eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const formattedDate = dateObject.toLocaleDateString('en-US', options);

    return formattedDate;
  };

  return (
    <View style={[styles.boxContainer, gutters.marginHorizontal_10]}>
      <View style={styles.card}>
        <Text style={styles.header}>Request details</Text>
        <View style={styles.detailRow}>
          <Text style={styles.label}>School name</Text>
          <Text style={styles.value}>
            {
              currentLoanRequest?.financeApplicants[0]?.academicLevel
                ?.merchantBranch?.branchNameEn
            }
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Student name</Text>
          <Text style={styles.value}>
            {
              currentLoanRequest?.financeApplicants[0]?.applicant
                ?.dependent_first_name
            }
            {
              currentLoanRequest?.financeApplicants[0]?.applicant
                ?.dependent_last_name
            }
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Current student grade</Text>
          <Text style={styles.value}>
            {
              currentLoanRequest?.financeApplicants[0]?.academicLevel
                ?.academicYear?.nameEn
            }
          </Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Application date</Text>
          <Text style={styles.value}>
            {formatDate(currentLoanRequest?.createdDate)}
          </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  boxContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
    padding: moderateScale(10),
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    color: '#666',
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default RequestDetailsItem;
