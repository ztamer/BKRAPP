export type LocalizedText = {
  ar: string;
  en: string;
  fr: string;
};

export type Formula = {
  id: number;
  name: string;
  label: LocalizedText;
  description: LocalizedText;
  value: string;
  unit: string;
  orderFormula: number;
};

export enum FactorType {
  IntervalFactor = 'intervalFactor',
  UniqueValueFactor = 'uniqueValueFactor',
}

export type IntervalFactor = {
  type: FactorType.IntervalFactor;
  id: number;
  name: string;
  label: LocalizedText;
  description: LocalizedText;
  unit: string;
  hidden: boolean;
  fromApi: boolean;
  factorOrder: number;
  startValue: string;
  endValue: string;
};

export type UniqueValueFactor = {
  type: FactorType.UniqueValueFactor;
  id: number;
  name: string;
  label: LocalizedText;
  description: LocalizedText;
  unit: string;
  hidden: boolean;
  fromApi: boolean;
  factorOrder: number;
  value: string;
};

export type Factor = IntervalFactor | UniqueValueFactor;

export type LoanCategory = {
  id: number;
  name: string;
  label: LocalizedText;
  description: LocalizedText;
  clazz: string;
};

export type LoanConfiguration = {
  id: number;
  name: string;
  label: LocalizedText;
  description: LocalizedText;
  active: boolean;
  segments: any[]; // Adjust the type based on the expected structure of segments
  formulas: Formula[];
  factors: Factor[];
  loanCategory: LoanCategory;
};
