import React from 'react';
import { fireEvent } from '@testing-library/react-native';
import { customRender } from '@/helpers/test-utils';
import { TestIDs } from '@/enums/TestIDs';
import LoanCard from './LoanCard';

const mockLoan = {
  loanId: 4,
  refundAccountNumber: '035183598478731',
  loanType: 'Express Loan',
  loanTypeCode: 'ELT',
  originalAmount: 10000,
  remainingCapital: 0,
  installmentAmount: 322.67,
  nextTermAmount: 322.67,
  firstTermDate: 1483228800000,
  lastTermDate: 1577836800000,
  establishmentDate: 1483574400000,
  nextPaymentDate: 1572566400000,
  status: 'COMPLETED',
  amortizationSchedules: [],
  clazz: 'com.proxym.bankerise.vendor.common.resource.loan.Loan',
};

jest.mock('@/components/atoms/Icons', () => ({
  ArrowLineIcon: () => null,
}));
describe('LoanCard component', () => {
  test('renders loan details correctly', () => {
    const handleDetails = jest.fn();
    const { getByText } = customRender(
      <LoanCard loan={mockLoan} handleDetails={handleDetails} />,
    );

    expect(getByText(mockLoan.loanType)).toBeTruthy();
    expect(
      getByText(`Original Amount: ${mockLoan.originalAmount}`),
    ).toBeTruthy();
  });

  test('calls handleDetails when pressed', () => {
    const handleDetails = jest.fn();
    const { getByTestId } = customRender(
      <LoanCard loan={mockLoan} handleDetails={handleDetails} />,
    );

    fireEvent.press(getByTestId(TestIDs.LOAN_CARD));
    expect(handleDetails).toHaveBeenCalledTimes(1);
  });
});
