import { ISavedUserMasterCard } from '@/types/schemas/card';

export const MockedPaymentCards: ISavedUserMasterCard[] = [
  {
    id: 1,
    customerId: '457658686',
    token: '4263368804192397',
    mastercardHashedNumber: '426336xxxxxx2397',
    expiryDate: '2028',
    holderName: 'Mohamed Gaber',
    isDefault: true,
    brand: 'VISA',
    fundingMethod: 'DEBIT',
    scheme: 'VISA',
  },
  {
    id: 2,
    customerId: '457658686',
    token: '4263368804192397',
    mastercardHashedNumber: '426336xxxxxx5693',
    expiryDate: '2020',
    holderName: 'Mohamed Gaber',
    isDefault: false,
    brand: 'VISA',
    fundingMethod: 'DEBIT',
    scheme: 'VISA',
  },
];
