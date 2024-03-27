import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { UserLoansScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { Loan } from '@/types/schemas/loan';
import { ACTIVE_LOAN_REQUEST_MOCK } from '@/__mocks__/loans';

const LoanDetails = ({ route }: UserLoansScreenProps<Pages.LOAN_DETAILS>) => {
  const loanId = route.params?.itemId;
  const [loanDetails, setLoanDetails] = useState<Loan>();

  useEffect(() => {
    const fetchLoanDetails = () => {
      try {
        // Simulate fetching loan details from an API
        const data = ACTIVE_LOAN_REQUEST_MOCK;
        setLoanDetails(data);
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
      <Text style={styles.title}>Loan Type: {loanDetails.status}</Text>
      <Text>Loan ID: {loanDetails.id}</Text>
      <Text>Transaction Ref: {loanDetails.transactionRef}</Text>
      <Text>Booking Date: {loanDetails.bookingDate}</Text>
      <Text>Approved Amount: {loanDetails.approvedAmount}</Text>
      <Text>Tenor Applied: {loanDetails.tenorApplied}</Text>
      <Text>Amount Applied: {loanDetails.amountApplied}</Text>
      <Text>Interest Rate: {loanDetails.interestRate}</Text>
      <Text>Expected Installment: {loanDetails.expectedInstallment}</Text>
      <Text>Status: {loanDetails.status}</Text>
      <Text>Terms and Conditions ID: {loanDetails.termsAndConditions.id}</Text>
      {/* Render additional details as needed */}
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
