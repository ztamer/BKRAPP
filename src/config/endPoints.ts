import { Mock } from '@/__mocks__';
import { LoansMock } from '@/__mocks__/loans';
import * as env from '../../env.json';

export const SESSION = {
  UPDATE: { url: '', method: 'POST', useStorage: false },
};

const { GATEWAY_URL, USE_MOCK } = env;

export const API_BASIC_URL = {
  SECURED_API: `${GATEWAY_URL}/secure/`,
  PUBLIC_API: `${GATEWAY_URL}/public/`,
  UNSECURED_API: `${GATEWAY_URL}/`,
};

export const APIS = {
  AUTH: {
    LOGIN: {
      url: `${API_BASIC_URL.UNSECURED_API}login/oauth2/code/fabmisr-front-client`,
      method: 'GET',
      useMock: USE_MOCK,
      mock: Mock.AuthenticationMock.Login,
    },
    LOGOUT: {
      url: `${API_BASIC_URL.UNSECURED_API}gw/logout`,
      method: 'POST',
      useMock: USE_MOCK,
      mock: Mock.AuthenticationMock.Logout,
    },
    LOGIN_FINGERPRINT: {
      url: `${API_BASIC_URL.UNSECURED_API}loginFingerPrint`,
      method: 'POST',
    },
    FORGOT_PASSWORD: {
      url: `${API_BASIC_URL.UNSECURED_API}forgotPwd`,
      method: 'POST',
    },
    REGISTER: { url: `${API_BASIC_URL.UNSECURED_API}signup`, method: 'POST' },
    CHALLENGE_INFO: {
      url: `${GATEWAY_URL}/public/challenge-info`,
      method: 'GET',
      useMock: false,
    },
    START_KEYCLOAK_LOGIN: {
      url: `${API_BASIC_URL.UNSECURED_API}authorization`,
      method: 'GET',
      useMock: false,
    },
    RESUME_LOGIN: {
      url: `${GATEWAY_URL}`,
      method: 'GET',
      useMock: false,
    },
    WHO_AMI: {
      url: `${API_BASIC_URL.UNSECURED_API}secured/users/me`,
      method: 'GET',
    },
    BIOMETRIC_ENROLL_PROCESS: {
      START: {
        url: `${API_BASIC_URL.SECURED_API}biometric/enroll/start`,
        method: 'POST',
      },
      VALIDATE: {
        url: `${API_BASIC_URL.SECURED_API}biometric/enroll/validate`,
        method: 'POST',
      },
    },
    FINGER_PRINT: {
      START_LOGIN: {
        url: `${API_BASIC_URL.PUBLIC_API}login/biometric/start`,
        method: 'POST',
      },
    },
  },
  CHALLENGE: {
    SECURED: {
      BIOMETRIC_VALIDATION: {
        url: `${API_BASIC_URL.SECURED_API}biometric/validate`,
        method: 'POST',
      },
    },
    PUBLIC: {
      BIOMETRIC_VALIDATION: {
        url: `${API_BASIC_URL.PUBLIC_API}biometric/validate`,
        method: 'POST',
      },
    },
    OTP: {
      PUBLIC: {
        url: `${API_BASIC_URL.PUBLIC_API}otp/challenge/validate`,
        method: 'POST',
        useMock: false,
      },
      SECURE: {
        url: `${API_BASIC_URL.SECURED_API}otp/challenge/validate`,
        method: 'POST',
        useMock: false,
      },
      RE_SEND: {
        PUBLIC: {
          url: `${API_BASIC_URL.PUBLIC_API}otp/challenge/resend`,
          method: 'GET',
          useMock: false,
        },
        SECURE: {
          url: `${API_BASIC_URL.SECURED_API}otp/challenge/resend`,
          method: 'GET',
          useMock: false,
        },
      },
    },
    FINGER_PRINT: {
      PUBLIC: {
        url: `${API_BASIC_URL.PUBLIC_API}biometric/validate`,
        method: 'POST',
      },
      SECURE: {
        url: `${API_BASIC_URL.SECURED_API}biometric/enroll/validate`,
        method: 'POST',
      },
    },
  },
  FINGER_PRINT: {
    ENROLL: {
      START: {
        url: `${API_BASIC_URL.SECURED_API}biometric/enroll/start`,
        method: 'POST',
      },
      VALIDATE: {
        url: `${API_BASIC_URL.SECURED_API}biometric/enroll/validate`,
        method: 'POST',
      },
    },
  },
  SECRET_QUESTION: {
    SEQ_LIST: {
      url: `${API_BASIC_URL.SECURED_API}api/secretquestion/getAllQuestions`,
      method: 'GET',
    },
    SEQ_SAVE: {
      url: `${API_BASIC_URL.SECURED_API}api/secretquestion/saveList`,
      method: 'POST',
    },
  },
  PUBLIC: {
    AUTH: {
      RESET_USER_PASSWORD: {
        url: `${API_BASIC_URL.PUBLIC_API}user/password`,
        method: 'POST',
      },
      RESUME_RESET_PASSWORD: {
        url: `${API_BASIC_URL.PUBLIC_API}user/password/resume`,
        method: 'POST',
      },
    },
    LOOKUPS: {
      url: `${API_BASIC_URL.PUBLIC_API}lookups`,
      method: 'GET',
    },
    LOOKUPS_EAGER: {
      url: `${API_BASIC_URL.PUBLIC_API}lookups/eager`,
      method: 'GET',
    },
    FILTERED_CITITES: {
      url: `${API_BASIC_URL.PUBLIC_API}branches/cities-areas`,
      method: 'GET',
    },
    DECISION_TABLES: {
      MIN_AGE: {
        url: `${API_BASIC_URL.PUBLIC_API}decision-table/min-age`,
        method: 'GET',
        useMock: false,
      },
    },
    OFFERS: {
      url: `${API_BASIC_URL.PUBLIC_API}offer/all`,
      method: 'GET',
      useMock: false,
      mock: Mock.OffersMock,
    },
    VALIFY: {
      GET_VALIFY_CONFIG: {
        url: `${API_BASIC_URL.PUBLIC_API}valify/config`,
        method: 'GET',
      },
      GET_VALIFY_TOKEN: {
        url: `${API_BASIC_URL.PUBLIC_API}valify/accessToken`,
        method: 'GET',
      },
      GET_VALIFY_DATA: {
        url: `${API_BASIC_URL.PUBLIC_API}valify/scan`,
        method: 'POST',
        useMock: false,
        mock: Mock.ValifyMock.userData,
      },
    },
    MERCHANTS: {
      FEATURED: {
        url: `${API_BASIC_URL.PUBLIC_API}merchant/featured`,
        method: 'GET',
        useMock: false,
      },
      GET_UNIVERSITIES: {
        url: `${API_BASIC_URL.PUBLIC_API}merchant/filter`,
        method: 'POST',
        useMock: false,
        mock: Mock.MerchantMock.MERCHANT_LIST,
      },
      GET_CATEGORIES: {
        url: `${API_BASIC_URL.PUBLIC_API}merchant/category`,
        method: 'GET',
        useMock: false,
      },
      GET_CURRICULUM: {
        url: `${API_BASIC_URL.PUBLIC_API}merchant/curriculum`,
        method: 'GET',
        useMock: false,
      },
      BRANCH: {
        url: `${API_BASIC_URL.PUBLIC_API}merchant/merchant-branch/summary/{id}`,
        method: 'GET',
        useMock: false,
      },
      GET_LOAN_CONFIG: {
        url: `${API_BASIC_URL.PUBLIC_API}api/simulator/simulator/{name}`,
        method: 'GET',
      },
      GET_ACADEMIC_YEAR: {
        url: `${API_BASIC_URL.PUBLIC_API}merchant/academic-year/distinct`,
        method: 'GET',
        useMock: false,
      },
      MERCHANT_LOCATIONS: {
        url: `${API_BASIC_URL.PUBLIC_API}merchant/merchant-locations`,
        method: 'GET',
        useMock: false,
      },
    },
    FAQS: {
      GET_FAQS: {
        url: `${API_BASIC_URL.PUBLIC_API}faq/list`,
        method: 'GET',
        useMock: false,
        mock: Mock.FaqsMock.Faqs,
      },
    },
    LEGAL_NOTICE: {
      GET_LEGAL_NOTICE: {
        url: `${API_BASIC_URL.UNSECURED_API}api/legalNotice`,
        method: 'GET',
        useMock: false,
        mock: Mock.LegalNoticeMock.LegalNotice,
      },
      TERMS_CONDITIONS: {
        url: `${API_BASIC_URL.PUBLIC_API}termsAndConditions/all`,
        method: 'GET',
        useMock: false,
        mock: Mock.LegalNoticeMock.LegalNotice,
      },
      TERMS_CONDITIONS_BY_NAME: {
        url: `${API_BASIC_URL.PUBLIC_API}termsAndConditions/getByName`,
        method: 'GET',
        useMock: false,
        mock: Mock.LegalNoticeMock.LegalNotice,
      },
    },
    SIMULATOR: {
      GET_LOANS: {
        url: `${API_BASIC_URL.UNSECURED_API}api/simulator/loans`,
        method: 'GET',
      },
      GET_LOAN_CATEGORIES: {
        url: `${API_BASIC_URL.UNSECURED_API}api/simulator/loans/category`,
        method: 'GET',
        useMock: USE_MOCK,
      },
      GET_SAVINGS: {
        url: `${API_BASIC_URL.UNSECURED_API}api/simulator/saving`,
        method: 'GET',
      },
      GET_SAVING_CATEGORIES: {
        url: `${API_BASIC_URL.UNSECURED_API}api/simulator/saving/category`,
        method: 'GET',
      },
    },
    DOCUMENT: {
      UPLOAD_DOCUMENT: {
        url: `${API_BASIC_URL.PUBLIC_API}upload`,
        method: 'POST',
      },
      FETCH_DOCUMENT_LIST: {
        url: `${API_BASIC_URL.SECURED_API}user/get/files/by-customer`,
        method: 'GET',
      },
      GET_DOCUMENT_CONTENT: {
        url: `${API_BASIC_URL.SECURED_API}user/get/file/by-id`,
        method: 'GET',
      },
    },
    CONTACT: {
      POST_CONTACTS: {
        url: `${API_BASIC_URL.UNSECURED_API}contact`,
        method: 'POST',
      },
      GET_CONTACTS: {
        url: `${API_BASIC_URL.UNSECURED_API}contacts`,
        method: 'GET',
      },
    },
    CURRENCIES: {
      GET_CURRENCIES: {
        url: `${API_BASIC_URL.UNSECURED_API}api/currencies/all`,
        method: 'GET',
        useMock: USE_MOCK,
        mock: Mock.CurrenciesMock,
      },
    },
    ATM_BRANCHES: {
      GET_BRANCHES_LOCATOR: {
        url: `${API_BASIC_URL.UNSECURED_API}api/bank/branch`,
        method: 'POST',
        useMock: USE_MOCK,
      },
      GET_ATMS_LOCATOR: {
        url: `${API_BASIC_URL.UNSECURED_API}api/bank/atm`,
        method: 'POST',
        useMock: USE_MOCK,
      },
      GET_BRANCH_DETAIL: {
        url: `${API_BASIC_URL.UNSECURED_API}bank/branch/detail`,
        method: 'POST',
      },
      GET_ATM_DETAIL: {
        url: `${API_BASIC_URL.UNSECURED_API}api/bank/atm`,
        method: 'POST',
      },
    },
    BRANCHES: {
      GET_BRANCHES: {
        url: `${API_BASIC_URL.PUBLIC_API}branches`,
        method: 'POST',
        useMock: false,
        mock: Mock.BranchesMock,
      },
    },
    FILE: {
      DEPRECATED_DOWNLOAD: {
        url: `${API_BASIC_URL.PUBLIC_API}merchant/file`,
        method: 'GET',
      },
    },
    FEEDBACK: {
      ADD_FEEDBACK: {
        url: `${API_BASIC_URL.PUBLIC_API}workflow/start`,
        method: 'POST',
        useMock: false,
      },
    },
  },
  PRIVATE: {
    PAYMENT: {
      INITIATE_PAYMENT: {
        url: `${API_BASIC_URL.SECURED_API}payment/session`,
        method: 'GET',
        useMock: false,
        mock: 'SESSION2K24',
      },
      MAKE_PAYMENT: {
        url: `${API_BASIC_URL.SECURED_API}payment/pay`,
        method: 'PUT',
      },
    },
    LOANS: {
      GET_LOAN_REQUEST: {
        url: `${API_BASIC_URL.SECURED_API}finance/requests/active`,
        method: 'GET',
      },
      GET_LOANS_LIST: {
        url: `${API_BASIC_URL.SECURED_API}payment/allocations`,
        method: 'GET',
        useMock: false,
        mock: LoansMock.LoansRequests,
      },
      GET_LOAN_DETAILS: {
        url: `${API_BASIC_URL.SECURED_API}finance/requests/details`,
        method: 'GET',
      },
      GET_EARLY_SETTLEMENT_DETAILS: {
        url: `${API_BASIC_URL.SECURED_API}abacus/payout/receipt`,
        method: 'GET',
        useMock: false,
        mock: LoansMock.earlySettlementDetails,
      },
      GET_LOAN_SUPPORTING_DOCS: {
        url: `${API_BASIC_URL.SECURED_API}application/enhancement/files`,
        method: 'GET',
        useMock: false, //
        mock: LoansMock.UploadedDocuments,
      },
    },
    ACCOUNT: {
      GET_CUSTOMER_ACCOUNTS: {
        url: `${GATEWAY_URL}/api/accounts/all`,
        method: 'GET',
        useMock: USE_MOCK,
        mock: Mock.AccountsMock.Accounts,
      },
      GET_CUSTOMER_ACCOUNT_DETAIL: {
        url: `${GATEWAY_URL}/api/accounts`,
        method: 'POST',
      },
      GET_ACCOUNTS_STATEMENT: {
        url: `${GATEWAY_URL}/api/accounts/txhistory`,
        method: 'POST',
        useMock: USE_MOCK,
        mock: Mock.AccountsMock.TxHistory,
      },
      GET_ACCOUNT_TRANSACTIONS_FILE: {
        url: `${GATEWAY_URL}/report/txhistory`,
        method: 'POST',
        useMock: false,
      },
      GET_ACCOUNT_RIB: {
        url: `${GATEWAY_URL}/rib/pdf`,
        method: 'POST',
      },
    },
    DEVICES: {
      GET_DEVICES: {
        url: `${API_BASIC_URL.SECURED_API}api/devices`,
        method: 'GET',
        useMock: USE_MOCK,
        mock: Mock.DevicesMock.Devices,
      },
      DELETE_DEVICE: {
        url: `${API_BASIC_URL.SECURED_API}api/devices/delete`,
        method: 'DELETE',
      },
      UPDATE_DEVICE: {
        url: `${API_BASIC_URL.SECURED_API}api/devices/status`,
        method: 'POST',
      },
      MAKE_TRANSACTIONAL: {
        url: `${API_BASIC_URL.SECURED_API}api/devices/transactional`,
        method: 'POST',
      },
      SESSION,
    },
    PROFILE: {
      UPDATE_USER: {
        url: `${API_BASIC_URL.SECURED_API}api/user/updateUser`,
        method: 'POST',
      },
      UPLOAD_FILE: {
        url: `${API_BASIC_URL.SECURED_API}api/user/uploadPhotoUser`,
        method: 'POST',
      },
      UPDATE_PASSWORD: {
        url: `${API_BASIC_URL.SECURED_API}user/password`,
        method: 'POST',
      },
      UPDATE_PROFILE: {
        url: `${API_BASIC_URL.SECURED_API}user/update`,
        method: 'POST',
      },
      SESSION,
    },
    SETTINGS: {
      UPDATE_MIN_MAX: {
        url: `${API_BASIC_URL.SECURED_API}account/updateMinAndMaxAmount`,
        method: 'POST',
      },
    },
    EREQUEST: {
      GET_THEMES: {
        url: `${API_BASIC_URL.SECURED_API}service-request/display`,
        method: 'GET',
      },
      GET_E_REQUEST_LIST: {
        url: `${API_BASIC_URL.SECURED_API}service-request/findUserRequest`,
        method: 'GET',
      },
      GET_FORMS: {
        url: `${API_BASIC_URL.UNSECURED_API}api/forms`,
        method: 'GET',
      },
      FIND_ALL: {
        url: `${API_BASIC_URL.UNSECURED_API}api/v1/forms`,
        method: 'GET',
      },
      GET_FORM: {
        url: `${API_BASIC_URL.SECURED_API}service-request`,
        method: 'GET',
      },
      SAVE_FORM: {
        url: `${API_BASIC_URL.SECURED_API}service-request/save`,
        method: 'POST',
      },
    },
    CARDS: {
      GET_CARDS_LIST: {
        url: `${API_BASIC_URL.UNSECURED_API}mastercard/user/cards`,
        method: 'GET',
        useMock: false,
        mock: Mock.MockedPaymentCards,
      },
      UPDATE_CARD: {
        url: `${API_BASIC_URL.UNSECURED_API}mastercard/update`,
        method: 'PUT',
      },
      DELETE_CARD: {
        url: `${API_BASIC_URL.UNSECURED_API}mastercard/delete-card`,
        method: 'DELETE',
      },
    },
    FEEDBACK: {
      ADD_FEEDBACK: {
        url: `${API_BASIC_URL.SECURED_API}api/workflow/start`,
        method: 'POST',
        useMock: false,
      },
    },
    FILE: {
      DOWNLOAD: {
        url: `${API_BASIC_URL.SECURED_API}file`,
        method: 'GET',
      },
    },
  },
  BUSINESS_PROCESS: {
    START: {
      PUBLIC: {
        url: `${API_BASIC_URL.PUBLIC_API}onboarding/start`,
        method: 'POST',
        useMock: false,
        mock: Mock.BusinessProcessMock.taskWizard,
      },
      SECURE: {
        url: `${API_BASIC_URL.SECURED_API}onboarding/start`,
        method: 'POST',
        useMock: false,
        mock: Mock.BusinessProcessMock.taskWizard,
      },
    },
    ACTIVE_ONBOARDING: {
      PUBLIC: {
        url: `${API_BASIC_URL.PUBLIC_API}check/active-onboarding`,
        method: 'GET',
        useMock: false,
      },
      SECURE: {
        url: `${API_BASIC_URL.SECURED_API}check/active-onboarding`,
        method: 'GET',
        useMock: false,
      },
    },
    IS_USER_DEVICE: {
      url: `${API_BASIC_URL.PUBLIC_API}check/is-user-device`,
      method: 'GET',
      useMock: false,
    },
    IS_CUSTOMER_BLOCKED: {
      url: `${API_BASIC_URL.SECURED_API}customer-rejected/isBlocked`,
      method: 'GET',
      useMock: false,
    },
    TASK: {
      'credit-application-v2': {
        url: `${API_BASIC_URL.SECURED_API}api/workflow/task`,
        useMock: false,
        method: 'GET',
      },
      checkbook_request: {
        url: `${API_BASIC_URL.SECURED_API}api/workflow/task`,
        useMock: false,
        method: 'GET',
      },
    },
    FORM: {
      PUBLIC: {
        url: `${API_BASIC_URL.PUBLIC_API}workflow/form`,
        useMock: false,
        method: 'GET',
      },
      SECURE: {
        url: `${API_BASIC_URL.PUBLIC_API}workflow/form`,
        useMock: false,
        method: 'GET',
      },
    },
    CONTINUE: {
      PUBLIC: {
        url: `${API_BASIC_URL.PUBLIC_API}workflow/tasks`,
        method: 'PUT',
        useMock: false,
        mock: Mock.BusinessProcessMock.taskWizard,
      },
      SECURE: {
        url: `${API_BASIC_URL.SECURED_API}api/workflow/tasks`,
        method: 'PUT',
        useMock: false,
        mock: Mock.BusinessProcessMock.taskWizard,
      },
      bankerisefastonBoarding: {
        url: `${API_BASIC_URL.UNSECURED_API}api/on-boarding/resume`,
        method: 'PUT',
        useMock: false,
        mock: Mock.BusinessProcessMock.continueWizard,
      },
      checkbook_request: {
        url: `${API_BASIC_URL.SECURED_API}api/workflow/complete`,
        method: 'PUT',
        useMock: false,
        mock: Mock.BusinessProcessMock.continueWizard,
      },
      process: {
        url: `${API_BASIC_URL.UNSECURED_API}api/workflow/complete`,
        method: 'PUT',
        useMock: false,
        mock: Mock.BusinessProcessMock.continueWizard,
      },
    },
    UPDATE_VARIABLES: {
      url: `${API_BASIC_URL.PUBLIC_API}application/save/status`,
      method: 'PUT',
    },
  },
  NOTIFICATIONS: {
    GET_NOTIFICATION_HISTORY: {
      url: `${API_BASIC_URL.PUBLIC_API}notifications-management/get-notifications`,
      method: 'GET',
    },
    UPDATE_NOTIF_STATUS: {
      url: `${API_BASIC_URL.PUBLIC_API}notifications-management/update-status`,
      method: 'PUT',
    },
    UPDATE_ALL_READ: {
      url: `${API_BASIC_URL.PUBLIC_API}notifications-management/update-all-status`,
      method: 'PUT',
    },
  },
  OCR: {
    LEARNING: {
      url: `${API_BASIC_URL.UNSECURED_API}ocr/dema_trust_learning`,
      method: 'POST',
    },
    SCAN_DOCUMENT: {
      url: `${API_BASIC_URL.UNSECURED_API}ocr/dema_trust/scan-document`,
      method: 'POST',
    },
    SCAN_DOCUMENTS: {
      url: `${API_BASIC_URL.UNSECURED_API}ocr/dema_trust/scan-documents`,
      method: 'POST',
    },
  },
  CUSTOM: {
    DISABLE_PUSH_TOKEN: {
      url: `${API_BASIC_URL.SECURED_API}remove`,
      method: 'GET',
    },
    DEVICE_INFO: {
      url: `${GATEWAY_URL}/device/prov`,
      method: 'POST',
    },
    GET_VERSION_NOTIFICATION: {
      url: `${GATEWAY_URL}/version_notification/`,
      method: 'GET',
    },
    GET_TOPICS: {
      url: `${API_BASIC_URL.SECURED_API}notification/preferences`,
      method: 'GET',
    },
    GET_NOTIFICATION_HISTORY: {
      url: `${API_BASIC_URL.SECURED_API}notification/displayNotifications`,
      method: 'GET',
      useMock: USE_MOCK,
      mock: Mock.NotificationsMock.Notifications,
    },
    SAVA_NOTIF: {
      url: `${API_BASIC_URL.SECURED_API}notification/preferences`,
      method: 'POST',
    },
    UPDATE_NOTIF_STATUS: {
      url: `${API_BASIC_URL.SECURED_API}notification/notificationStatus`,
      method: 'PUT',
    },
    GET_TASK_BY_REFERENCE: {
      url: `${API_BASIC_URL.UNSECURED_API}api/workflow/task`,
      method: 'GET',
      useMock: false,
      mock: Mock.LegalNoticeMock.LegalNotice,
    },
    LOGOUT: {
      url: '/logout',
      method: 'POST',
      useMock: false,
    },
  },
  CONNECTIVITY: {
    url: `${API_BASIC_URL.PUBLIC_API}check/is-user-device`,
    method: 'GET',
    useMock: false,
  },
};
