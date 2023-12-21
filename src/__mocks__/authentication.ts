export const Login = {
  header: {
    statusCode: "000",
    errorMsg: "",
    key: "",
    description: "Success",
    providerCode: "03",
    providerDescription: "BankErise",
    messageType: "",
  },
  body: {
    type: "OBJECT_RESPONSE",
    result: {
      lastName: "Abbes",
      officePhoneNumber: "92451452",
      homePhoneNumber: "92451452",
      cin: "11815467",
      dateCreated: 1619516215000,
      countryCode: "216",
      photoUri:
        "/downloadFile?path=/data/bank-resources/CUSTOMER_DATA/000303/PROFILE/diana_2022-01-21-16-55.png",
      email: "bassem.kortas@proxym-it.com",
      dateOfBirth: 1619516369000,
      customerNumber: "000303",
      firstName: "Mahmoud",
      phoneNumber: "10 203 060",
      removed: false,
      nationality: "Tunisian",
      bankCustomer: {
        role: {
          name: "VIP",
          description: "VIP",
          rolesServices: [
            {
              services: [
                {
                  processList: ["CREATE", "DELETE"],
                  serviceName: "PERMANENT_TRANSFER",
                },
                {
                  processList: ["CREATE"],
                  serviceName: "INTERNATIONAL_TRANSFER",
                },
                {
                  processList: ["CREATE"],
                  serviceName: "OWN_ACCOUNT_TRANSFER",
                },
                {
                  processList: ["CREATE"],
                  serviceName: "LOCAL_TRANSFER",
                },
                {
                  processList: ["CREATE"],
                  serviceName: "MULTIPLE_TRANSFER",
                },
                {
                  processList: ["CREATE"],
                  serviceName: "WITHIN_BANK_TRANSFER",
                },
              ],
              category: "TRANSFER",
            },
            {
              services: [
                {
                  processList: ["CREATE", "DELETE", "UPDATE"],
                  serviceName: "LOCAL_BENEFICIARIES",
                },
                {
                  processList: ["CREATE", "DELETE", "UPDATE"],

                  serviceName: "INTERNATIONAL_BENEFICIARIES",
                },

                {
                  processList: ["DELETE", "CREATE", "UPDATE"],

                  serviceName: "WITHIN_BANK_BENEFICIARIES",
                },
              ],

              category: "BENEFICIARIES",
            },

            {
              services: [
                {
                  processList: ["VIEW"],

                  serviceName: "LOAN_MANAGEMENT",
                },
              ],

              category: "LOAN",
            },

            {
              services: [
                {
                  processList: ["UPDATE", "CREATE"],

                  serviceName: "ACCOUNT_MANAGEMENT",
                },
              ],

              category: "ACCOUNTS",
            },

            {
              services: [
                {
                  processList: ["UPDATE"],

                  serviceName: "UNBLOCK_CARD",
                },

                {
                  processList: ["UPDATE"],

                  serviceName: "BLOCK_CARD",
                },

                {
                  processList: ["UPDATE"],

                  serviceName: "UPDATE_LIMITS_CARD",
                },
              ],

              category: "CARDS",
            },
          ],

          id: 1616,

          enabled: false,
        },

        segment: {
          code: "DEFAULT",

          createdDate: 1619444363068,

          lastModifiedDate: 1623063536408,

          name: "DEFAULT",

          description: "DEFAULT",

          id: 188,

          clazz:
            "com.proxym.bankerise.common.resources.core.dto.segment.SegmentDto",

          masterSegment: {
            createdDate: 1619444363063,

            lastModifiedDate: 1619444363063,

            name: "DEFAULT_MASTER_SEGMENT",

            id: 187,
          },
        },

        branchName: "UIB Sahloul",

        bankName: "UIB",

        id: 1,

        customerNumber: "000303",
      },

      fullAddress: "sousse sahloul 3",

      countryName: "Tunisia",

      clazz: "com.proxym.bankerise.backend.user.common.models.UserDto",

      username: "mahmoud",

      status: "ACTIVE",
    },
  },
};

export const Logout = {
  header: {
    statusCode: "000",
    errorMsg: "",
    key: "",
    description: "Success",
    providerCode: "03",
    providerDescription: "BankErise",
    messageType: "",
  },
  body: { type: "BOOLEAN_RESPONSE", result: true },
};

export const CustomerValidation = {
  header: {
    statusCode: "OTP.300",
    errorMsg: "OTP is required for this Service",
    providerCode: "03",
    providerDescription: "BankErise",
    messageType: "WARNING",
    requestId: "23a0ed5f",
    encryptedKey: "73317b6e-1c66-47",
  },
  body: {
    type: "OBJECT_RESPONSE",
    result: {
      uuid: "100bfb561576595180532",
    },
  },
};

export const OtpValidation = {
  header: {
    statusCode: "COR.210",
    errorMsg: "FallBack Step.",
    providerCode: "03",
    providerDescription: "BankErise",
    messageType: "INFO",
    requestId: "48440d3e",
    encryptedKey: "99f534fd-87ff-4c",
  },
  body: {
    type: "OBJECT_RESPONSE",
    result: "99f534fd-87ff-4c",
  },
};
export const SubmitPassword = {
  header: {
    statusCode: "000",
    errorMsg: "",
    key: "",
    description: "Success",
    providerCode: "03",
    providerDescription: "BankErise",
    messageType: "",
  },
  body: {
    type: "OBJECT_RESPONSE",
    result: {
      responseId: "17cfe383",
      key: "ab9e43e8-8456-49",
      serviceName: "Registration Service",
      processName: "REGISTRATION_DB",
      genericResponse: {
        lastName: "Ben Khalifa",
        customerNumber: "000303",
        firstName: "Saber",
        phoneNumber: "92006914",
        removed: false,
        bankCustomer: {
          branchName: "Agence Grandes Entreprises Nabeul",
          bankName: "Bankerise",
          customerNumber: "000303",
          status: "BLOCKED",
        },
      },
    },
  },
};
export const startKeyCloakLogin = {
  header: {
    statusCode: "000",
    errorMsg: "",
    key: "",
    description: "Success",
    providerCode: "03",
    providerDescription: "BankErise",
    messageType: "",
  },
  body: {
    type: "OBJECT_RESPONSE",
    result: {
      responseType: "code",
      authUrl:
        "http://bankerise-keycloak.demo.proxym-it.tn/auth/realms/bankerise-front/protocol/openid-connect/auth",
      redirect_uri: "bkrmob",
      client_id: "front",
    },
  },
};

export const AuthenticationMock = {
  Login,
  Logout,
  CustomerValidation,
  OtpValidation,
  SubmitPassword,
  startKeyCloakLogin,
};
