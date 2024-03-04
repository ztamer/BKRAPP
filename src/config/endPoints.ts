import { ProcessName, ServiceName, ModuleName } from '@/enums/routes';
import { Mock } from '@/__mocks__';
import { AtmList, BranchList } from '@/__mocks__/branchAtm';
import { UNIVERSITY_DATA } from '@/__mocks__/simulator';
import * as env from '../../env.json';

export const SESSION = {
  UPDATE: { url: '', method: 'POST', useStorage: false },
};

const { IMG_URL, GATEWAY_URL, USE_MOCK, API_URL } = env;

export const API_BASIC_URL = {
  SECURED_API: `${GATEWAY_URL}/secure/`,
  PUBLIC_API: `${GATEWAY_URL}/public/`,
  UNSECURED_API: `${GATEWAY_URL}/`,
  IMG_URL,
  API_URL,
};

export const APIS: any = {
  AUTH: {
    LOGIN: {
      url: `${API_BASIC_URL.UNSECURED_API}login/oauth2/code/front`,
      method: 'POST',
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
  },
  CHALLENGE: {
    OTP: {
      url: `${API_BASIC_URL.PUBLIC_API}/otp/challenge/validateAndContinue`,
      method: 'POST',
    },
    SEQ: {
      url: `${API_BASIC_URL.SECURED_API}api/secretquestion/validateAndContinue`,
      method: 'POST',
    },
    CONTINUE: {
      url: `${API_BASIC_URL.UNSECURED_API}core/continue`,
      method: 'POST',
    },
    CHECK_PASSWORD: {
      url: `${API_BASIC_URL.UNSECURED_API}challenge/check-password/validateAndContinue`,
      method: 'POST',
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
    VALIFY: {
      GET_VALIFY_TOKEN: {
        url: `${API_BASIC_URL.PUBLIC_API}valify/accessToken`,
        method: 'POST',
      },
      GET_VALIFY_DATA: {
        url: `${API_BASIC_URL.PUBLIC_API}valify/scan`,
        method: 'POST',
        useMock: true,
        mock: Mock.ValifyMock.userData,
      },
    },
    OFFERS: {
      GET_OFFERS: {
        url: `${API_BASIC_URL.UNSECURED_API}api/offer/all`,
        method: 'GET',
        useMock: USE_MOCK,
        mock: Mock.OffersMock.Offers,
      },
      GET_OFFER_BYTYPE: {
        url: `${API_BASIC_URL.UNSECURED_API}api/offers/bytype`,
        method: 'GET',
      },
      SESSION,
    },
    NEWS: {
      GET_NEWS: {
        url: `${API_BASIC_URL.UNSECURED_API}api/content/all`,
        method: 'GET',
        useMock: USE_MOCK,
        mock: Mock.NewsMock.News,
      },
    },
    PRODUCTS: {
      GET_PRODUCTS: {
        url: `${API_BASIC_URL.UNSECURED_API}api/product/all`,
        method: 'GET',
        useMock: USE_MOCK,
        mock: Mock.ProductsMock.Products,
      },
    },
    FAQS: {
      GET_FAQS: {
        url: `${API_BASIC_URL.UNSECURED_API}api/faq/list`,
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
    },

    SIMULATOR: {
      GET_LOANS: {
        url: `${API_BASIC_URL.UNSECURED_API}api/simulator/loans`,
        method: 'GET',
        mock: Mock.SimulatorMock.carLoan,
      },
      GET_LOAN_CATEGORIES: {
        url: `${API_BASIC_URL.UNSECURED_API}api/simulator/loans/category`,
        method: 'GET',
        useMock: USE_MOCK,
        mock: Mock.SimulatorMock.LoanCategories,
      },
      GET_SAVINGS: {
        url: `${API_BASIC_URL.UNSECURED_API}api/simulator/saving`,
        method: 'GET',
        mock: Mock.SimulatorMock.Eapargne,
      },
      GET_SAVING_CATEGORIES: {
        url: `${API_BASIC_URL.UNSECURED_API}api/simulator/saving/category`,
        method: 'GET',
        mock: Mock.SimulatorMock.SavingsCategories,
      },
    },
    SECURITY_MENTION: {
      GET_SECURITY_MENTION: {
        url: `${API_BASIC_URL.UNSECURED_API}api/securityMention`,
        method: 'GET',
        useMock: USE_MOCK,
        mock: Mock.SecurityMentionMock.SecurityMention,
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
        mock: BranchList,
      },
      GET_ATMS_LOCATOR: {
        url: `${API_BASIC_URL.UNSECURED_API}api/bank/atm`,
        method: 'POST',
        useMock: USE_MOCK,
        mock: AtmList,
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
    MERCHANTS: {
      GET_UNIVERSITIES: {
        url: `${API_BASIC_URL.PUBLIC_API}merchant/university/search`,
        method: 'POST',
        useMock: true,
        mock: UNIVERSITY_DATA,
      },
    },
  },
  PRIVATE: {
    LOANS: {
      GET_LOANS: {
        url: `${API_BASIC_URL.SECURED_API}api/loans`,
        method: 'POST',
        useMock: true, // TODO update when API is ready
        mock: Mock.LoansMock.Loans,
      },
      GET_LOAN_DETAILS: {
        url: `${API_BASIC_URL.SECURED_API}api/loans/details`,
        method: 'POST',
      },
      CALCULATE_LOAN: {
        url: `${API_BASIC_URL.UNSECURED_API}loans/calculator/calculate`,
      },
      GET_LOAN_SCHEDULE_FILE: {
        url: `${API_BASIC_URL.SECURED_API}loan/report/txhistory`,
        method: 'POST',
        useMock: USE_MOCK,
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
    TRANSFER: {
      GET_LIST: {
        url: `${API_BASIC_URL.SECURED_API}api/transfer/displayTransferListByCustomer`,
        method: 'POST',
        useMock: USE_MOCK,
        mock: Mock.TransfersMock.Transfers,
      },
      GET_MULTIPLE_LIST: {
        url: `${API_BASIC_URL.SECURED_API}api/transfer/displayMultipleTransferListByCustomer`,
        method: 'POST',
        useMock: USE_MOCK,
        mock: Mock.TransfersMock.MultipleTransfers,
      },
      GET_PERMANENT_LIST: {
        url: `${API_BASIC_URL.SECURED_API}api/transfer/displayPermanentTransferListByCustomer`,
        method: 'POST',
        useMock: USE_MOCK,
        mock: Mock.TransfersMock.PermanentTransfers,
      },
      NEW_OAT: {
        url: `${API_BASIC_URL.SECURED_API}api/transfer/personal`,
        method: 'POST',
        processDetails: {
          category: ModuleName.TRANSFER,
          service: ServiceName.OWN_ACCOUNT_TRANSFER,
          process: ProcessName.CREATE,
        },
      },
      ADD_INTERNATIONAL: {
        url: `${API_BASIC_URL.SECURED_API}api/transfer/internationalTransfer`,
        method: 'POST',
        processDetails: {
          category: ModuleName.TRANSFER,
          service: ServiceName.INTERNATIONAL_TRANSFER,
          process: ProcessName.CREATE,
        },
      },
      ADD_WITHINBANK: {
        url: `${API_BASIC_URL.SECURED_API}api/transfer/withinBankTransfer`,
        method: 'POST',
        processDetails: {
          category: ModuleName.TRANSFER,
          service: ServiceName.WITHIN_BANK_TRANSFER,
          process: ProcessName.CREATE,
        },
      },
      ADD_NATIONAL: {
        url: `${API_BASIC_URL.SECURED_API}api/transfer/localTransfer`,
        method: 'POST',
        processDetails: {
          category: ModuleName.TRANSFER,
          service: ServiceName.LOCAL_TRANSFER,
          process: ProcessName.CREATE,
        },
      },
      NEW_WB: {
        url: `${API_BASIC_URL.SECURED_API}api/transfer/withinBankTransfer`,
        method: 'POST',
      },
      ADD_PERMANENT: {
        url: `${API_BASIC_URL.SECURED_API}api/transfer/permanentTransfer`,
        method: 'POST',
      },
      ADD_MULTIPLE: {
        url: `${API_BASIC_URL.SECURED_API}api/transfer/multipleTransfer`,
        method: 'POST',
      },
      ADD_CARD: { url: '', method: 'POST' }, // TODO: to be modified
      GET_ELIGIBLE_ACCOUNT: {
        url: `${API_BASIC_URL.SECURED_API}api/account/eligibleAccountsList`,
        method: 'POST',
      },
      GET_BENEF_BY_TYPE: {
        url: `${API_BASIC_URL.SECURED_API}api/beneficiaries/byType`,
        useMock: USE_MOCK,
        mock: Mock.BeneficiariesMock.Beneficiaries,
        method: 'POST',
      },

      CANCEL_TRANSFER: {
        url: `${API_BASIC_URL.SECURED_API}api/transfer/cancelPermanentTransfer`,
        method: 'POST',
      },
    },
    CARDS: {
      GET_CARDS: {
        url: `${API_BASIC_URL.SECURED_API}api/cards`,
        method: 'GET',
        useMock: USE_MOCK,
        mock: Mock.CardsMock.Cards,
      },
      BLOCK_CARD: {
        url: `${API_BASIC_URL.SECURED_API}api/cards/blockCard`,
        method: 'POST',
        processDetails: {
          category: ModuleName.CARDS,
          service: ServiceName.BLOCK_CARD,
          process: ProcessName.UPDATE,
        },
      },
      UNBLOCK_CARD: {
        url: `${API_BASIC_URL.SECURED_API}api/cards/unBlockCard`,
        method: 'POST',
        processDetails: {
          category: ModuleName.CARDS,
          service: ServiceName.UNBLOCK_CARD,
          process: ProcessName.UPDATE,
        },
      },
      GET_CARD: {
        url: `${API_BASIC_URL.SECURED_API}api/cards/getCard`,
        method: 'POST',
        useMock: USE_MOCK,
        mock: Mock.CardsMock.CardDetails,
      },
      GET_CARD_TRANSACTIONS_FILE: {
        url: `${API_BASIC_URL.SECURED_API}card/report/txhistory`,
        method: 'POST',
        useMock: false,
        mock: Mock.CardsMock.Cards,
      },
    },
    BENEFICIARIES: {
      GET_ALL_BENEFICIARIE: {
        url: `${API_BASIC_URL.SECURED_API}api/beneficiaries/all`,
        method: 'GET',
        useMock: USE_MOCK,
        mock: Mock.BeneficiariesMock.Beneficiaries,
      },
      GET_BENEFICIARIE_BY_FILTER: {
        url: `${API_BASIC_URL.SECURED_API}api/beneficiaries/filtered`,
        method: 'POST',
        useMock: USE_MOCK,
        mock: Mock.BeneficiariesMock.FiltredBeneficiaries,
      },
      BENEFICIARIE_ADD_INTERNATIONAL: {
        url: `${API_BASIC_URL.SECURED_API}api/beneficiaries/addInternational`,
        method: 'POST',
        processDetails: {
          category: ModuleName.BENEFICIARIES,
          service: ServiceName.INTERNATIONAL_BENEFICIARIES,
          process: ProcessName.CREATE,
        },
      },
      BENEFICIARIE_ADD_LOCAL: {
        url: `${API_BASIC_URL.SECURED_API}api/beneficiaries/addLocal`,
        method: 'POST',
        processDetails: {
          category: ModuleName.BENEFICIARIES,
          service: ServiceName.LOCAL_BENEFICIARIES,
          process: ProcessName.CREATE,
        },
      },
      BENEFICIARIE_ADD_WITHINBANK: {
        url: `${API_BASIC_URL.SECURED_API}api/beneficiaries/addwithinbank`,
        method: 'POST',
        processDetails: {
          category: ModuleName.BENEFICIARIES,
          service: ServiceName.WITHIN_BANK_BENEFICIARIES,
          process: ProcessName.CREATE,
        },
      },
      BENEFICIARIE_BY_TYPE: {
        url: `${API_BASIC_URL.SECURED_API}api/beneficiaries/byType`,
        method: 'POST',
        useMock: USE_MOCK,
        mock: Mock.BeneficiariesMock.BeneficiariesByType,
      },
      BENEFICIARIE_DELETE_INTERNATIONAL: {
        url: `${API_BASIC_URL.SECURED_API}api/beneficiaries/deleteInternational`,
        method: 'POST',
        processDetails: {
          category: ModuleName.BENEFICIARIES,
          service: ServiceName.INTERNATIONAL_BENEFICIARIES,
          process: ProcessName.DELETE,
        },
      },
      BENEFICIARIE_DELETE_LOCAL: {
        url: `${API_BASIC_URL.SECURED_API}api/beneficiaries/deleteLocal`,
        method: 'POST',
        processDetails: {
          category: ModuleName.BENEFICIARIES,
          service: ServiceName.LOCAL_BENEFICIARIES,
          process: ProcessName.DELETE,
        },
      },
      BENEFICIARIE_DELETE_WITHINBANK: {
        url: `${API_BASIC_URL.SECURED_API}api/beneficiaries/deleteWithInBank`,
        method: 'POST',
        processDetails: {
          category: ModuleName.BENEFICIARIES,
          service: ServiceName.WITHIN_BANK_BENEFICIARIES,
          process: ProcessName.DELETE,
        },
      },
      BENEFICIARIE_UPDATE_INTERNATIONAL: {
        url: `${API_BASIC_URL.SECURED_API}api/beneficiaries/updateInternational`,
        method: 'PUT',
        processDetails: {
          category: ModuleName.BENEFICIARIES,
          service: ServiceName.INTERNATIONAL_BENEFICIARIES,
          process: ProcessName.UPDATE,
        },
      },
      BENEFICIARIE_UPDATE_LOCAL: {
        url: `${API_BASIC_URL.SECURED_API}api/beneficiaries/updateLocal`,
        method: 'PUT',
        processDetails: {
          category: ModuleName.BENEFICIARIES,
          service: ServiceName.LOCAL_BENEFICIARIES,
          process: ProcessName.UPDATE,
        },
      },
      BENEFICIARIE_UPDATE_WITHINBANK: {
        url: `${API_BASIC_URL.SECURED_API}api/beneficiaries/updateWithInBank`,
        method: 'PUT',
        processDetails: {
          category: ModuleName.BENEFICIARIES,
          service: ServiceName.WITHIN_BANK_BENEFICIARIES,
          process: ProcessName.UPDATE,
        },
      },
      BANK_LIST: {
        url: `${API_BASIC_URL.UNSECURED_API}api/bank`,
        method: 'POST',
      },
      UPLOAD_AVATAR: {
        url: `${API_BASIC_URL.SECURED_API}api/beneficiaries/uploadFile`,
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
      UPDATE_PASSWORD: { url: '', method: 'POST' },
      SESSION,
      // UPLOAD_FILE: {url:  'uploadFile?path=avatar', method: 'POST'}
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
        url: `${API_BASIC_URL.PUBLIC_API}onboarding/start`,
        method: 'POST',
        useMock: false,
        mock: Mock.BusinessProcessMock.taskWizard,
      },
    },
    LIST: {
      'credit-application-v2': {
        url: `${API_BASIC_URL.SECURED_API}api/workflow/instances`,
        useMock: false,
        mock: Mock.BusinessProcessMock.list,
        method: 'GET',
      },
      checkbook_request: {
        url: `${API_BASIC_URL.SECURED_API}api/workflow/instances`,
        useMock: false,
        mock: Mock.BusinessProcessMock.list,
        method: 'GET',
      },
    },
    DETAILS: {
      'credit-application-v2': {
        url: `${API_BASIC_URL.SECURED_API}api/workflow/details`,
        useMock: false,
        method: 'GET',
      },
      bankerisefastonBoarding: {
        url: `${API_BASIC_URL.UNSECURED_API}api/on-boarding/details`,
        useMock: false,
        method: 'GET',
      },
      checkbook_request: {
        url: `${API_BASIC_URL.SECURED_API}api/workflow/details`,
        useMock: false,
        method: 'GET',
      },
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
        url: `${API_BASIC_URL.PUBLIC_API}workflow/tasks`,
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
  },
  NOTIFICATIONS: {
    SAVE_PUSH_TOKEN: {
      url: `${GATEWAY_URL}/notification/register-device`,
      method: 'POST',
    },
    DISABLE_PUSH_TOKEN: {
      url: `${API_BASIC_URL.SECURED_API}remove`,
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
};
