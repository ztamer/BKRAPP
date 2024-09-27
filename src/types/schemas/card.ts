export type ISavedUserMasterCard = {
  id: number;
  customerId: string;
  token: string;
  mastercardHashedNumber: string;
  expiryDate: string;
  holderName: string;
  isDefault: boolean;
  brand: string;
  fundingMethod: string;
  displayName: string;
  scheme: string;
};
