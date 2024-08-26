export enum MARITAL_STATUSES {
  SINGLE = 'S',
  MARRIED = 'M',
  DIVORCED = 'D',
  WIDOWED = 'W',
}

export function mapMaritalStatus(status: string): MARITAL_STATUSES {
  switch (status) {
    case 'أنسة':
    case 'أعزب':
      return MARITAL_STATUSES.SINGLE;
    case 'متزوج':
    case 'متزوجة':
      return MARITAL_STATUSES.MARRIED;
    case 'مطلقة':
    case 'مطلق':
      return MARITAL_STATUSES.DIVORCED;
    case 'أرملة':
    case 'أرمل':
      return MARITAL_STATUSES.WIDOWED;
    default:
      return MARITAL_STATUSES.SINGLE;
  }
}
