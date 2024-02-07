import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { Loan } from '@/types/schemas/loan';

const LoanDetails = ({ route }: ApplicationScreenProps<Pages.LOAN_DETAILS>) => {
  const loanId = route.params?.itemId;
  const [loanDetails, setLoanDetails] = useState<Loan>();

  useEffect(() => {
    const fetchLoanDetails = () => {
      try {
        const mockData = {
          loanId: 3,
          refundAccountNumber: '035183598478731',
          loanType: 'Car Loan',
          loanTypeCode: 'CLT',
          originalAmount: 30000,
          remainingCapital: 6972.56,
          installmentAmount: 498.04,
          nextTermAmount: 498.04,
          firstTermDate: 1388534400000,
          lastTermDate: 1609459200000,
          establishmentDate: 1388707200000,
          nextPaymentDate: 1572566400000,
          status: 'IN_PROGRESS',
          amortizationSchedules: [],
          clazz: 'com.proxym.bankerise.vendor.common.resource.loan.Loan',
        };
        setLoanDetails(mockData);
      } catch (error) {
        console.error('Error fetching loan details:', error);
      }
    };

    fetchLoanDetails();
  }, [loanId]);

  if (!loanDetails) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Loan Type: {loanDetails.loanType}</Text>
      <Text>Loan ID: {loanDetails.loanId}</Text>
      <Text>Refund Account Number: {loanDetails.refundAccountNumber}</Text>
      <Text>Original Amount: {loanDetails.originalAmount}</Text>
      <Text>Remaining Capital: {loanDetails.remainingCapital}</Text>
      <Text>Installment Amount: {loanDetails.installmentAmount}</Text>
      <Text>Next Term Amount: {loanDetails.nextTermAmount}</Text>
      <Text>
        First Term Date: {new Date(loanDetails.firstTermDate).toDateString()}
      </Text>
      <Text>
        Last Term Date: {new Date(loanDetails.lastTermDate).toDateString()}
      </Text>
      <Text>
        Establishment Date:
        {new Date(loanDetails.establishmentDate).toDateString()}
      </Text>
      <Text>
        Next Payment Date:
        {new Date(loanDetails.nextPaymentDate).toDateString()}
      </Text>
      <Text>Status: {loanDetails.status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 5,
    margin: 10,
    borderWidth: 1,
    borderColor: '#ccc',
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
});

export default LoanDetails;
