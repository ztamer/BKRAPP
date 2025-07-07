export enum ErrorMsgTypes {
  Error = 'Error',
  Info = 'Info',
  Success = 'Success',
  Process = 'PROCESS',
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
  isBottomSheet?: boolean;
  bottomSheetHeight?: string | number;
  header?: {
    errorMsg?: string;
  };
  duration?: number;
  action?: () => void;
  buttonAction?: {
    title?: string;
    action?: () => void;
  };
  disableDismiss?: boolean;
};
