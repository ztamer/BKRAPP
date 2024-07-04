export type OCRResponseRoot = {
  nameValuePairs: NameValuePairs;
};

export type NameValuePairs = {
  state: string;
  ocrResult: OcrResult;
  capturedImages: CapturedImage[];
  events: Event[];
  errors: OcrErrors[];
};

export type OcrErrors = {
  code: number;
  date: string;
  message: string;
  screen: string;
  timestamp: number;
  type: string;
};

export type OcrResult = {
  captures: Captures;
  documentVerificationResult: DocumentVerificationResult;
  hmacDataList: HmacDataList[];
  ocrResult: ValifyOcrResult;
  sessionID: string;
};

export type Captures = {
  nationalIdBack: string;
  nationalIdFront: string;
};

export type DocumentVerificationResult = any;

export type HmacDataList = {
  hmacDigest: string;
  rawResponse: string;
  serviceID: string;
};

export type ValifyOcrResult = {
  advancedConfidence: AdvancedConfidence;
  age: string;
  backNid: string;
  birthGovernorate: string;
  combinationID: string;
  dateOfBirth: string;
  documentVerificationPlus: DocumentVerificationPlus;
  expiryDate: string;
  firstName: string;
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
};

export type AdvancedConfidence = {
  fraud_detection_details: FraudDetectionDetails;
  fraud_detection_zone: number;
};

export type FraudDetectionDetails = {
  face_fraud_confidence: number;
  face_fraud_zone: number;
  front_image_manipulation_confidence: number;
  front_image_manipulation_zone: number;
};

export type DocumentVerificationPlus = {
  back_data_validity: boolean;
  expired: boolean;
  front_data_validity: boolean;
  is_back_greyscale: boolean;
  is_front_greyscale: boolean;
  review_required: any[];
};

export type CapturedImage = {
  nationalIDLabel: string;
  nationalIdImage: string;
};

export type Event = {
  date: string;
  key: string;
  screen: string;
  timestamp: number;
  type: string;
};
