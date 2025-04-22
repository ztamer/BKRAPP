export interface CustomState {
  isLoading: boolean;
  getResult: any;
  error: any;
}

export type CustomGetPayload = {
  endpoint: string;
  requestData?: any;
  options?: any;
};
