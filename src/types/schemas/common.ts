export type Paginated<T> = PaginationOptions & {
  content: Array<T>;
};
export type PaginationOptions = {
  empty: boolean;
  first: boolean;
  last: boolean;
  number: number;
  numberOfElements: number;
  size: number;
  totalElements: number;
  totalPages: number;
  pageable?: {
    pageNumber: number;
  };
};
export type FiltersPayload = {
  filters: {
    key: string;
    operator: SEARCH_OPERATOR_ENUM;
    value: unknown | unknown[];
    to?: unknown;
  }[];
  sort?: string[];
  sortDirection?: 'ASC' | 'DESC';
};
export type PaginatedWithFiltersResourcePayload = {
  pageNumber: number;
  pageSize: number;
} & FiltersPayload;
export declare enum SEARCH_OPERATOR_ENUM {
  EQUAL = 'EQUAL',
  EQUAL_IGNORE_CASE = 'EQUAL_IGNORE_CASE',
  NOT_EQUAL = 'NOT_EQUAL',
  NOT_EQUAL_IGNORE_CASE = 'NOT_EQUAL_IGNORE_CASE',
  GREATER_THEN = 'GREATER_THEN',
  GREATER_THEN_EQUAL = 'GREATER_THEN_EQUAL',
  LESS_THEN = 'LESS_THEN',
  LESS_THEN_EQUAL = 'LESS_THEN_EQUAL',
  START_WITH = 'START_WITH',
  START_WITH_IGNORE_CASE = 'START_WITH_IGNORE_CASE',
  END_WITH = 'END_WITH',
  END_WITH_IGNORE_CASE = 'END_WITH_IGNORE_CASE',
  CONTAIN = 'CONTAIN',
  CONTAIN_IGNORE_CASE = 'CONTAIN_IGNORE_CASE',
  IN = 'IN',
  NOT_IN = 'NOT_IN',
  IS_NULL = 'IS_NULL',
  IS_NOT_NULL = 'IS_NOT_NULL',
  BETWEEN = 'BETWEEN',
  LIKE = 'LIKE',
  LIKE_IGNORE_CASE = 'LIKE_IGNORE_CASE',
  NOT_LIKE = 'NOT_LIKE',
  BETWEEN_DATE = 'BETWEEN_DATE',
  IN_LIST = 'IN_LIST',
}
