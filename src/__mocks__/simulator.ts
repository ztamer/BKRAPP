import {
  OrganizationLevel,
  UniversityDataItem,
} from '@/types/schemas/merchant';

export const OrganizationDetails: OrganizationLevel[] = [
  {
    id: 1,
    levelTitle: 'Kindergarten',
    academicLevels: [
      {
        id: 1,
        subLevelTitle: 'KG1',
        fees: '200.000',
      },
      {
        id: 2,
        subLevelTitle: 'KG2',
        fees: '250.000',
      },
    ],
  },
  {
    id: 2,
    levelTitle: 'Elementary school',
    academicLevels: [
      {
        id: 1,
        subLevelTitle: 'EL1',
        fees: '200.000',
      },
      {
        id: 2,
        subLevelTitle: 'EL2',
        fees: '250.000',
      },
      {
        id: 3,
        subLevelTitle: 'EL3',
        fees: '340.000',
      },
      {
        id: 4,
        subLevelTitle: 'EL4',
        fees: '400.000',
      },
    ],
  },
  {
    id: 3,
    levelTitle: 'High School',
    academicLevels: [
      {
        id: 1,
        subLevelTitle: 'HS1',
        fees: '250.000',
      },
      {
        id: 2,
        subLevelTitle: 'HS2',
        fees: '280.000',
      },
      {
        id: 3,
        subLevelTitle: 'HS3',
        fees: '330.000',
      },
    ],
  },
];
export const UNIVERSITY_DATA: UniversityDataItem[] = [
  {
    id: 1,
    imagePath: require('./images/home/BIS.png'),
    titleAR: 'British International College',
    name: 'British International College',
    price: 3500000,
    organizationLevels: OrganizationDetails,
  },
  {
    id: 4,
    imagePath: require('./images/home/BIS.png'),
    titleAR: 'Assiut University ',
    name: 'Assiut University ',
    price: 3500000,
    organizationLevels: OrganizationDetails,
  },
  {
    id: 5,
    imagePath: require('./images/home/BIS.png'),
    titleAR: 'Arab Open University (AOU)',
    name: 'Arab Open University (AOU)',
    price: 3500000,
    organizationLevels: OrganizationDetails,
  },
  {
    id: 6,
    imagePath: require('./images/home/BIS.png'),
    titleAR: 'Delta University for Science and Technology',
    name: 'Delta University for Science and Technology',
    price: 3500000,
    organizationLevels: OrganizationDetails,
  },
  {
    id: 7,
    imagePath: require('./images/home/BIS.png'),
    titleAR: 'Future University in Egypt - FUE',
    name: 'Future University in Egypt - FUE',
    price: 3500000,
    organizationLevels: OrganizationDetails,
  },
  {
    id: 2,
    imagePath: require('./images/home/DIS.png'),
    titleAR: 'Liverpool international School',
    name: 'Liverpool international School',
    price: 4000000,
    organizationLevels: OrganizationDetails,
  },
  {
    id: 3,
    imagePath: require('./images/home/BICC.png'),
    titleAR: 'Dome International School',
    name: 'Dome International School',
    price: 4500000,
    organizationLevels: OrganizationDetails,
  },
  {
    id: 9,
    imagePath: require('./images/home/BICC.png'),
    titleAR: 'Badr University in Cairo',
    name: 'Badr University in Cairo',
    price: 4500000,
    organizationLevels: OrganizationDetails,
  },
  {
    id: 10,
    imagePath: require('./images/home/BICC.png'),
    titleAR: 'Ahram Canadian University',
    name: 'Ahram Canadian University',
    price: 4500000,
    organizationLevels: OrganizationDetails,
  },
  {
    id: 11,
    imagePath: require('./images/home/BICC.png'),
    titleAR: 'Modern Sciences & Arts University (MSA)',
    name: 'Modern Sciences & Arts University (MSA)',
    price: 4500000,
    organizationLevels: OrganizationDetails,
  },
  {
    id: 12,
    imagePath: require('./images/home/BICC.png'),
    titleAR: 'Nahda University in Beni Suef',
    name: 'Nahda University in Beni Suef',
    price: 4500000,
    organizationLevels: OrganizationDetails,
  },
];
export const LoanCategories = {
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
    type: 'LIST_RESPONSE',
    result: [
      {
        id: 1678,
        name: 'CAR_LOAN',
        label: {
          ar: 'Car Loan ar',
          en: 'Car Loan',
          fr: 'Car Loan fr',
        },
        description: {
          ar: 'Car Loan',
          en: 'Car Loan',
          fr: 'Car Loan',
        },
        clazz:
          'com.proxym.bankerise.common.resources.core.dto.simulator.loan.LoanCategoriesDto',
      },
      {
        id: 1328,
        name: 'Home_loan ',
        label: {
          ar: 'home loan ar',
          en: 'home loan',
          fr: 'home loan fr',
        },
        description: {
          ar: 'home loan',
          en: 'home loan',
          fr: 'home loan',
        },
        clazz:
          'com.proxym.bankerise.common.resources.core.dto.simulator.loan.LoanCategoriesDto',
      },
      {
        id: 4584,
        name: 'Student',
        label: {
          ar: 'Etudiant',
          en: 'Student',
          fr: 'Etudiant',
        },
        description: {
          ar: 'Crédit pour les  étudiants',
          en: 'Credit for student',
          fr: 'Crédit pour les  étudiants',
        },
        clazz:
          'com.proxym.bankerise.common.resources.core.dto.simulator.loan.LoanCategoriesDto',
      },
      {
        id: 4586,
        name: 'Mini_projet',
        label: {
          ar: 'Mini projects',
          en: 'Mini projects',
          fr: 'Mini projets',
        },
        description: {
          ar: 'Crédit pour les mini projects',
          en: 'Credit for mini projects',
          fr: 'Crédit pour les mini projects',
        },
        clazz:
          'com.proxym.bankerise.common.resources.core.dto.simulator.loan.LoanCategoriesDto',
      },
    ],
  },
};

export const Loans = {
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
    type: 'LIST_RESPONSE',
    result: [
      {
        id: 39431,
        name: 'Ma_Maison_Credit',
        label: { ar: 'AR', en: 'My First Homeoip', fr: 'My First Homeoip' },
        description: {
          ar: 'AR',
          en: 'My First Home description',
          fr: 'My First Home',
        },
        active: true,
        segment: 'RETAIL',
        formulas: [
          {
            description: {
              ar: 'Monthly Payment',
              en: 'Monthly Payment',
              fr: 'Monthly Payment',
            },
            id: 27528,
            label: { en: 'Monthly Payment', fr: 'Monthly Payment' },
            name: 'formula1',
            unit: 'CCY',
            value:
              '( (Amout-AUTO_FIN) * ( ((TMM+5)/100) /12) ) / ( 1 - ( 1 + ( ((TMM+5)/100) /12)) ^ (-(Period*12)) )',
          },
        ],
        factors: [
          {
            type: 'intervalFactor',
            id: 39434,
            name: 'Period',
            label: { ar: 'Period', en: 'Period', fr: 'Period' },
            description: { ar: 'Period', en: 'Period', fr: 'Period' },
            unit: 'YEARS',
            hidden: false,
            startValue: '1',
            endValue: '20',
          },
          {
            type: 'uniqueValueFactor',
            id: 39442,
            name: 'TMM',
            label: { ar: '', en: 'TMM', fr: 'TMM' },
            description: { ar: '', en: 'TMM', fr: '' },
            unit: 'PERCENT',
            hidden: true,
            value: 7.5,
            fromApi: true,
          },
          {
            type: 'intervalFactor',
            id: 39436,
            name: 'AUTO_FIN',
            label: {
              ar: 'Personal Contribution',
              en: 'Personal Contribution',
              fr: 'Personal Contribution',
            },
            description: {
              ar: 'Personal Contribution',
              en: 'Personal Contribution',
              fr: 'Personal Contribution',
            },
            unit: 'CCY',
            hidden: false,
            startValue: '1000',
            endValue: 'Amout-1000',
          },
          {
            type: 'intervalFactor',
            id: 39433,
            name: 'Amout',
            label: { ar: 'AR', en: 'Amount requested', fr: 'Amount requested' },
            description: {
              ar: 'AR',
              en: 'Amount requested',
              fr: 'Amount requested',
            },
            unit: 'CCY',
            hidden: false,
            startValue: '5000',
            endValue: '200000',
          },
        ],
        loanCategory: {
          id: 39373,
          name: 'IMMOBILIER',
          label: {
            ar: 'رهن عقاري',
            en: 'Home Loan',
            fr: 'Crédit Immobilier',
          },
          description: {
            ar: 'رهن عقاري',
            en: 'Home Loan',
            fr: 'Crédit Immobilier',
          },
        },
      },
    ],
  },
};

export const SavingsCategories = {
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
    type: 'LIST_RESPONSE',
    result: [
      {
        id: 1378,
        name: 'Epargne Home',
        label: {
          ar: 'Epargne Home',
          en: 'Epargne Home',
          fr: 'Epargne Home',
        },
        description: {
          ar: 'Epargne Home',
          en: 'Epargne Home',
          fr: 'Epargne Home',
        },
        clazz:
          'com.proxym.bankerise.common.resources.core.dto.simulator.saving.SavingCategoriesDto',
      },
      {
        id: 7682,
        name: 'Consommation',
        label: {
          ar: 'Consommation',
          en: 'Consommation',
          fr: 'Consommation',
        },
        description: {
          ar: 'Crédit pour consommation',
          en: 'Crédit pour consommation',
          fr: 'Crédit pour consommation',
        },
        clazz:
          'com.proxym.bankerise.common.resources.core.dto.simulator.saving.SavingCategoriesDto',
      },
    ],
  },
};

export const Savings = {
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
    type: 'LIST_RESPONSE',
    result: [
      {
        id: 39432,
        name: 'Ma_Maison_epargne',
        label: { ar: 'AR', en: 'Epargne DARI', fr: 'My First Home' },
        description: {
          ar: 'AR',
          en: 'Epargne DARI description',
          fr: 'My First Home',
        },
        active: true,
        segment: 'RETAIL',
        formulas: [
          {
            label: { ar: 'AR', en: 'Epargne constituée', fr: 'FR' },
            value:
              '((V_mensuel*Duree)+V_INITIAL)+(((Duree+1)*(V_INITIAL+(V_mensuel*(Duree/2)))*taux)/12)',
            unit: 'CCY',
          },
          {
            label: { ar: 'AR', en: 'Total des versements', fr: 'FR' },
            value: '(V_mensuel*Duree)+V_INITIAL',
            unit: 'CCY',
          },
          {
            label: { ar: 'AR', en: 'Interets acquis', fr: 'FR' },
            value: '((Duree+1)*(V_INITIAL+(V_mensuel*(Duree/2)))*taux)/12',
            unit: 'CCY',
          },
        ],
        factors: [
          {
            type: 'intervalFactor',
            id: 39434,
            name: 'V_INITIAL',
            label: { ar: 'ar', en: 'Versement initial', fr: 'fr' },
            description: { ar: 'ar', en: 'Versement initial', fr: 'fr' },
            unit: 'CCY',
            hidden: false,
            startValue: '10',
            endValue: '10000',
          },
          {
            type: 'intervalFactor',
            id: 39435,
            name: 'V_mensuel',
            label: { ar: 'ar', en: 'Versement mensuel', fr: 'fr' },
            description: { ar: 'ar', en: 'Versement mensuel', fr: 'fr' },
            unit: 'CCY',
            hidden: false,
            startValue: '50',
            endValue: '5000',
          },
          {
            type: 'intervalFactor',
            id: 39436,
            name: 'Duree',
            label: { ar: 'ar', en: 'Durée', fr: 'fr' },
            description: { ar: 'ar', en: 'Durée', fr: 'fr' },
            unit: 'MONTH',
            hidden: false,
            startValue: '3',
            endValue: '60',
          },
          {
            type: 'uniqueValueFactor',
            id: 39442,
            name: 'taux',
            label: { ar: '', en: 'taux', fr: 'fr' },
            description: { ar: '', en: 'taux', fr: '' },
            unit: 'PERCENT',
            hidden: true,
            value: '0.05',
            fromApi: false,
          },
        ],
        SavingsCategory: {
          id: 39373,
          name: 'IMMOBILIER',
          label: { ar: 'رهن عقاري', en: 'Home Loan', fr: 'Crédit Immobilier' },
          description: {
            ar: 'رهن عقاري',
            en: 'Home Loan',
            fr: 'Crédit Immobilier',
          },
        },
      },
    ],
  },
};

export const Eapargne = {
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
    type: 'LIST_RESPONSE',
    result: [
      {
        id: 1379,
        name: 'My_First_Home',
        label: {
          ar: 'My First Home',
          en: 'My First Home',
          fr: 'My First Home',
        },
        description: {
          ar: 'My First Home',
          en: 'My First Home',
          fr: 'My First Home',
        },
        active: true,
        segment: 'DEFAULT',
        formulas: [
          {
            id: 1381,
            name: 'formule_saving',
            label: {
              ar: 'formule saving',
              en: 'formule saving',
              fr: 'formule saving',
            },
            description: {
              ar: 'formule saving',
              en: 'formule saving',
              fr: 'formule saving',
            },
            value: 'Amt/Salary',
            unit: 'CCY',
            orderFormula: 0,
          },
        ],
        factors: [
          {
            type: 'uniqueValueFactor',
            id: 1382,
            name: 'Salary',
            label: {
              ar: 'Salary',
              en: 'Salary',
              fr: 'Salary',
            },
            description: {
              ar: 'Salary',
              en: 'Salary',
              fr: 'Salary',
            },
            unit: 'CCY',
            hidden: false,
            fromApi: true,
            factorOrder: 7,
            value: '',
          },
          {
            type: 'intervalFactor',
            id: 1380,
            name: 'Amt',
            label: {
              ar: 'Amt',
              en: 'Amt',
              fr: 'Amt',
            },
            description: {
              ar: 'Amt',
              en: 'Amt',
              fr: 'Amt',
            },
            unit: 'CCY',
            hidden: false,
            fromApi: false,
            factorOrder: 6,
            startValue: '10',
            endValue: '500000',
          },
        ],
        savingCategory: {
          clazz:
            'com.proxym.bankerise.common.resources.core.dto.simulator.saving.SavingCategoriesDto',
          id: 1378,
          name: 'Epargne Home',
          label: {
            ar: 'Epargne Home',
            en: 'Epargne Home',
            fr: 'Epargne Home',
          },
          description: {
            ar: 'Epargne Home',
            en: 'Epargne Home',
            fr: 'Epargne Home',
          },
        },
        clazz:
          'com.proxym.bankerise.common.resources.core.dto.simulator.saving.SavingDto',
      },
      {
        id: 7734,
        name: 'Local commercial',
        label: {
          ar: 'Local commercial',
          en: 'Local commercial',
          fr: 'Local commercial',
        },
        description: {
          ar: 'Local commercial',
          en: 'Local commercial',
          fr: 'Local commercial',
        },
        active: true,
        segment: 'DEFAULT',
        formulas: [
          {
            id: 7737,
            name: 'factor1',
            label: {
              ar: 'factor1',
              en: 'factor1',
              fr: 'factor1',
            },
            description: {
              ar: 'factor1',
              en: 'factor1',
              fr: 'factor1',
            },
            value: 'test1/test2',
            unit: 'MONTH',
            orderFormula: 0,
          },
        ],
        factors: [
          {
            type: 'uniqueValueFactor',
            id: 7735,
            name: 'test1',
            label: {
              ar: 'test1',
              en: 'test1',
              fr: 'test1',
            },
            description: {
              ar: 'test1',
              en: 'test1',
              fr: 'test1',
            },
            unit: 'YEARS',
            hidden: false,
            fromApi: false,
            factorOrder: 0,
            value: '5',
          },
          {
            type: 'intervalFactor',
            id: 7736,
            name: 'test2',
            label: {
              ar: 'test2',
              en: 'test2',
              fr: 'test2',
            },
            description: {
              ar: 'test2',
              en: 'test2',
              fr: 'test2',
            },
            unit: 'CCY',
            hidden: false,
            fromApi: false,
            factorOrder: 0,
            startValue: '1',
            endValue: '1000',
          },
        ],
        savingCategory: {
          clazz:
            'com.proxym.bankerise.common.resources.core.dto.simulator.saving.SavingCategoriesDto',
          id: 1378,
          name: 'Epargne Home',
          label: {
            ar: 'Epargne Home',
            en: 'Epargne Home',
            fr: 'Epargne Home',
          },
          description: {
            ar: 'Epargne Home',
            en: 'Epargne Home',
            fr: 'Epargne Home',
          },
        },
        clazz:
          'com.proxym.bankerise.common.resources.core.dto.simulator.saving.SavingDto',
      },
      {
        id: 10097,
        name: 'test',
        label: {
          ar: 'test',
          en: 'test',
          fr: 'test',
        },
        description: {
          ar: 'test',
          en: 'test',
          fr: 'test',
        },
        active: true,
        segment: 'DEFAULT',
        formulas: [
          {
            id: 10099,
            name: 'formule1',
            label: {
              ar: 'formule1',
              en: 'formule1',
              fr: 'formule1',
            },
            description: {
              ar: 'formule1',
              en: 'formule1',
              fr: 'formule1',
            },
            value: 'fact1*2',
            unit: 'MONTH',
            orderFormula: 0,
          },
        ],
        factors: [
          {
            type: 'uniqueValueFactor',
            id: 10098,
            name: 'fact1',
            label: {
              ar: 'fact1',
              en: 'fact1',
              fr: 'fact1',
            },
            description: {
              ar: 'fact1',
              en: 'fact1',
              fr: 'fact1',
            },
            unit: 'CCY',
            hidden: false,
            fromApi: false,
            factorOrder: 0,
            value: '2',
          },
        ],
        savingCategory: {
          clazz:
            'com.proxym.bankerise.common.resources.core.dto.simulator.saving.SavingCategoriesDto',
          id: 1378,
          name: 'Epargne Home',
          label: {
            ar: 'Epargne Home',
            en: 'Epargne Home',
            fr: 'Epargne Home',
          },
          description: {
            ar: 'Epargne Home',
            en: 'Epargne Home',
            fr: 'Epargne Home',
          },
        },
        clazz:
          'com.proxym.bankerise.common.resources.core.dto.simulator.saving.SavingDto',
      },
    ],
  },
};

export const Consomation = {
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
    type: 'LIST_RESPONSE',
    result: [
      {
        id: 7691,
        name: 'Renouvellement maison',
        label: {
          ar: 'Renouvellement maison',
          en: 'Renouvellement maison',
          fr: 'Renouvellement maison',
        },
        description: {
          ar: 'Renouvellement maison',
          en: 'Renouvellement maison',
          fr: 'Renouvellement maison',
        },
        active: true,
        segment: 'DEFAULT',
        formulas: [
          {
            id: 7695,
            name: 'formule1',
            label: {
              ar: 'formule1',
              en: 'formule1',
              fr: 'formule1',
            },
            description: {
              ar: 'formule1',
              en: 'formule1',
              fr: 'formule1',
            },
            value: '(Amount-test)/Duree',
            unit: 'PERCENT',
            orderFormula: 0,
          },
          {
            id: 7696,
            name: 'formule2',
            label: {
              ar: 'formule2',
              en: 'formule2',
              fr: 'formule2',
            },
            description: {
              ar: 'formule2',
              en: 'formule2',
              fr: 'formule2',
            },
            value: 'Amount/Duree',
            unit: 'PERCENT',
            orderFormula: 0,
          },
        ],
        factors: [
          {
            type: 'intervalFactor',
            id: 7692,
            name: 'Amount',
            label: {
              ar: 'Amount',
              en: 'Amount',
              fr: 'Amount',
            },
            description: {
              ar: 'Amount',
              en: 'Amount',
              fr: 'Amount',
            },
            unit: 'CCY',
            hidden: false,
            fromApi: false,
            factorOrder: 0,
            startValue: '10',
            endValue: '100000',
          },
          {
            type: 'intervalFactor',
            id: 7693,
            name: 'Duree',
            label: {
              ar: ' Duree',
              en: ' Duree',
              fr: ' Duree',
            },
            description: {
              ar: 'Duree',
              en: 'Duree',
              fr: 'Duree',
            },
            unit: 'YEARS',
            hidden: false,
            fromApi: false,
            factorOrder: 0,
            startValue: '2',
            endValue: '15',
          },
          {
            type: 'uniqueValueFactor',
            id: 7694,
            name: 'test',
            label: {
              ar: 'test',
              en: 'test',
              fr: 'test',
            },
            description: {
              ar: 'test',
              en: 'test',
              fr: 'test',
            },
            unit: 'CCY',
            hidden: false,
            fromApi: false,
            factorOrder: 0,
            value: '2',
          },
        ],
        savingCategory: {
          clazz:
            'com.proxym.bankerise.common.resources.core.dto.simulator.saving.SavingCategoriesDto',
          id: 7682,
          name: 'Consommation',
          label: {
            ar: 'Consommation',
            en: 'Consommation',
            fr: 'Consommation',
          },
          description: {
            ar: 'Crédit pour consommation',
            en: 'Crédit pour consommation',
            fr: 'Crédit pour consommation',
          },
        },
        clazz:
          'com.proxym.bankerise.common.resources.core.dto.simulator.saving.SavingDto',
      },
    ],
  },
};

export const carLoan = {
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
    type: 'LIST_RESPONSE',
    result: [
      {
        id: 1679,
        name: 'popular_car',
        label: {
          ar: 'Popular Car ar',
          en: 'Popular Car',
          fr: 'Popular Car fr',
        },
        description: {
          ar: 'Popular Car',
          en: 'Popular Car',
          fr: 'Popular Car',
        },
        active: true,
        segment: 'DEFAULT',
        formulas: [
          {
            id: 1682,
            name: 'total_amount',
            label: {
              ar: 'Total amount ar',
              en: 'Total amount',
              fr: 'Total amount fr',
            },
            description: {
              ar: 'Total amount',
              en: 'Total amount',
              fr: 'Total amount',
            },
            value: 'amount * period',
            unit: 'CCY',
            orderFormula: 0,
          },
        ],
        factors: [
          {
            type: 'intervalFactor',
            id: 1681,
            name: 'period',
            label: {
              ar: 'period ar',
              en: 'period',
              fr: 'period fr',
            },
            description: {
              ar: 'period',
              en: 'period',
              fr: 'period',
            },
            unit: 'MONTH',
            hidden: false,
            fromApi: false,
            factorOrder: 9,
            startValue: '1',
            endValue: '24',
          },
          {
            type: 'intervalFactor',
            id: 1680,
            name: 'amount',
            label: {
              ar: 'Amount ar',
              en: 'Amount',
              fr: 'Amount fr',
            },
            description: {
              ar: 'Amount',
              en: 'Amount',
              fr: 'Amount',
            },
            unit: 'CCY',
            hidden: false,
            fromApi: false,
            factorOrder: 8,
            startValue: '50',
            endValue: '500',
          },
        ],
        loanCategory: {
          clazz:
            'com.proxym.bankerise.common.resources.core.dto.simulator.loan.LoanCategoriesDto',
          id: 1678,
          name: 'CAR_LOAN',
          label: {
            ar: 'Car Loan ar',
            en: 'Car Loan',
            fr: 'Car Loan fr',
          },
          description: {
            ar: 'Car Loan',
            en: 'Car Loan',
            fr: 'Car Loan',
          },
        },
      },
    ],
  },
};

export const SimulatorMock = {
  Loans,
  LoanCategories,
  Savings,
  SavingsCategories,
  Eapargne,
  Consomation,
  carLoan,
};
