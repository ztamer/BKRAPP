import { ValifySuccessResponseModel } from '@/types/schemas/valify';

const userData: ValifySuccessResponseModel = {
  nameValuePairs: {
    status: 'string',
    ekycResult: {
      vidvocrResult: {
        captures: {
          nationalIdBack: '',
          nationalIdFront: '',
        },
        documentVerificationResult: {
          success: true,
        },
        ocrResult: {
          age: '35',
          backConfidence: 1,
          backDataValidity: true,
          backNid: '28709160201147',
          birthGovernorate: 'الاسكندرية',
          combinationID: '1024',
          dateOfBirth: '1987/09/16',
          expired: false,
          expiryDate: '2028/07/25',
          firstName: 'هند',
          frontConfidence: 1,
          frontDataValidity: true,
          frontNid: '28709160201147',
          fullName: 'محمد محمود الصعيدى',
          gender: 'أنثى',
          governorate: 'الإسكندرية',
          husbandName: '',
          isRootOfTrustCompatible: true,
          maritalStatus: 'M',
          policeStation: 'اول المنتزه',
          profession: 'بكالوريوس تجارة',
          releaseDate: '2021/07',
          religion: 'مسلمة',
          serialNumber: 'IY7376919',
          street: '١٣ ش محمود صدقى۔سيدى بشر',
          transactionIdBack: '16887290585128168321',
          transactionIdFront: '16887290293420433700',
        },
        sessionID: '',
      },
      vidvLivenessData: {},
    },
  },
};

export const ValifyMock = { userData };
