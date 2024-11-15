export enum ErrorMsgTypes {
  Error = 'Error',
  Info = 'Info',
  Success = 'Success',
  Process = 'PROCESS',
  BottomSheet = 'BOTTOM_SHEET',
}

export type AlertState = {
  showAlert: boolean;
  alert: ErrorMessagePayload | null;
  onConfirm: (() => void) | null;
  disabledAlert: boolean;
};

export type ErrorMessagePayload = {
  message?: any;
  title?: any;
  status?: number;
  businessCode?: string;
  type: ErrorMsgTypes;
  header?: {
    errorMsg?: string;
  };
  duration?: number;
  action?: () => void;
};
