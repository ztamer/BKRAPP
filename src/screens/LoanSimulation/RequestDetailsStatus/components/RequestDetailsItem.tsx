import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { useSelector } from 'react-redux';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { DropDownArrowIconRequestDetails } from '@/components/atoms/Icons';

const RequestDetailsItem = ({
  isAccordion = false,
}: {
  isAccordion?: boolean;
}) => {
  const { gutters } = useTheme();
  const currentLoanRequest = useSelector(getLoanRequestSelector);
  const [isExpanded, setIsExpanded] = useState(true);

  const rotateAnimRequestDetails = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(rotateAnimRequestDetails, {
      toValue: isExpanded ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isExpanded, rotateAnimRequestDetails]);

  const rotate = rotateAnimRequestDetails.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const formatDate = (date: any) => {
    let finalDate;

    if (date?.split(' ')?.length === 2) {
      finalDate = date?.split(' ')[0];
    } else {
      finalDate = date;
    }
    //eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    //eslint-disable-next-line no-unsafe-optional-chaining
    const [month, day, year] = finalDate?.split('/').map(Number);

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
        <View style={[styles.headerDetails]}>
          <Text style={[styles.header, gutters.marginVertical_16]}>
            Request Details
          </Text>
          {isAccordion && (
            <TouchableOpacity onPress={() => setIsExpanded(!isExpanded)}>
              <Animated.View style={{ transform: [{ rotate }] }}>
                <DropDownArrowIconRequestDetails />
              </Animated.View>
            </TouchableOpacity>
          )}
        </View>
        {(isExpanded || !isAccordion) && (
          <>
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
                }{' '}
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
          </>
        )}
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
  headerDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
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
