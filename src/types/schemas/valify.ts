import { z } from 'zod';

export interface AuthResponse {
  access_token: string;
  expires_in: number;
  token_type: string;
  scope: string;
  refresh_token: string;
}

export type UserAuthObject = {
  username: string;
  password: string;
  client_id: string;
  client_secret: string;
  grant_type: string;
};

export type OCRObject = {
  document_type: 'egy_nid' | 'passport' | 'egy_car_license';
  data: {
    front_img: string;
    back_img: string;
    bundle_key: string;
    lang: 'en' | 'ar';
  };
};

export const AuthResponseSchema = z.object({
  access_token: z.string(),
  expires_in: z.number(),
  token_type: z.string(),
  scope: z.string(),
  refresh_token: z.string(),
});

export const UserAuthObjectSchema = z.object({
  username: z.string(),
  password: z.string(),
  client_id: z.string(),
  client_secret: z.string(),
  grant_type: z.string(),
});

export const OCRRequestSchema = z.object({
  document_type: z.enum(['egy_nid', 'passport', 'egy_car_license']),
  data: z.object({
    front_img: z.string(),
    back_img: z.string(),
    bundle_key: z.string(),
    lang: z.enum(['en', 'ar']),
  }),
});
export interface OcrResult {
  age: string;
  backConfidence: number;
  backDataValidity: boolean;
  backNid: string;
  birthGovernorate: string;
  combinationID: string;
  dateOfBirth: string;
  expired: boolean;
  expiryDate: string;
  firstName: string;
  frontConfidence: number;
  frontDataValidity: boolean;
  frontNid: string;
  fullName: string;
  gender: string;
  governorate: string;
  husbandName: string;
  isRootOfTrustCompatible: boolean;
  maritalStatus: string;
  policeStation: string;
  profession: string;
  releaseDate: string;
  religion: string;
  serialNumber: string;
  street: string;
  transactionIdBack: string;
  transactionIdFront: string;
}
export interface ValifySuccessResponseModel {
  nameValuePairs: {
    status: string;
    ekycResult: {
      vidvocrResult: {
        captures: {
          nationalIdBack: string;
          nationalIdFront: string;
        };
        documentVerificationResult: {
          success: boolean;
        };
        ocrResult: OcrResult;
        sessionID: string;
      };
      vidvLivenessData: object;
    };
  };
}
export const OCRResponseSchema = z.object({
  result: z.object({
    first_name: z.string(),
    full_name: z.string(),
    street: z.string(),
    front_nid: z.string(),
    serial_number: z.string(),
    back_nid: z.string(),
    release_date: z.string(),
    gender: z.string(),
    marital_status: z.string(),
    profession: z.string(),
    religion: z.string(),
    husband_name: z.string(),
    date_of_birth: z.string(),
    age: z.number(),
    birth_governorate: z.string(),
    police_station: z.string(),
    governorate: z.string(),
    expiry_date: z.string(),
  }),
  transaction_id: z.string(),
  trials_remaining: z.number(),
});
