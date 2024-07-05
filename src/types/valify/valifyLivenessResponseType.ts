export type LivenessRootResponse = {
  nameValuePairs: NameValuePairs;
};

export type NameValuePairs = {
  state: string;
  errorCode: number;
  errorMessage: string;
  livenessResult: LivenessResult;
  capturedImages: CapturedImage[];
};

export type LivenessResult = {
  capturedImage: string;
  facematchSuccess: boolean;
  facematchTransactionID: string;
  hmacDataList: HmacDataList[];
  livenessSuccess: boolean;
  similarityScore: number;
};

export type HmacDataList = {
  hmacDigest: string;
  rawResponse: string;
  serviceID: string;
};

export type CapturedImage = {
  action: string;
  faceSample: string;
  id: number;
  status: boolean;
};
