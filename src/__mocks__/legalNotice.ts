export const LegalNotice = {
  header: {
    statusCode: '000',
    errorMsg: '',
    key: '',
    description: 'Success',
    providerCode: '03',
    providerDescription: 'BankErise',
    messageType: '',
  },
  body: {
    type: 'OBJECT_RESPONSE',
    result: {
      id: 31967,
      theme: 'LEGAL_NOTICE',
      description: {
        ar: '<p>C&#39; est une description en arabe.................</p>\r\n',
        en: '<p>C&#39; est une description en anglais.................</p>\r\n',
        fr: '<p>C&#39; est une description en fran&ccedil;ais.................</p>\r\n',
      },
    },
  },
};

export const LegalNoticeMock = { LegalNotice };
