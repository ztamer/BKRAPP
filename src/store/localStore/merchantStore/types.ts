export type MerchantListPayload = {
  merchantCategory?: string;
  merchantType?: string;
  curriculum?: string;
  governorate?: string;
  merchantNameAr?: string;
  merchantNameEn?: string;
  area?: string;
  status?: AccountStatus;
  statusList?: AccountStatus[];
  agreementType?: boolean;
  featured?: boolean;
  firstCharacter?: string;
  selectedLetter?: string;
};
export type MerchantListQueryParams = {
  page?: number;
  size?: number;
};

export type GetMerchantListActionPayload = {
  body: MerchantListPayload;
  queryParams: MerchantListQueryParams;
};

export enum AccountStatus {
  PUBLISHED = 'PUBLISHED',
  UNPUBLISHED = 'UNPUBLISHED',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
  PENDING = 'PENDING',
}
