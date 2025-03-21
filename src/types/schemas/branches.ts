export type BranchList = Array<Branch>;

export type Branch = {
  branchID?: number;
  bic?: string;
  branchCode?: string;
  branchName?: {
    ar?: string;
    en?: string;
    fr?: string;
  };
  status: string;
  mainBranch?: boolean;
  latitude?: number;
  longitude?: number;
  address?: {
    zipCode?: string;
    streetName?: string;
    phone?: string;
    city?: string;
    latitude?: string;
    longitude?: string;
    area?: string;
  };
  fullUrlImage: string;
  image: string;
  scheduleList: ScheduleListType;
  services?: Array<{
    serviceName?: {
      ar?: string;
      en?: string;
      fr?: string;
    };
    description?: {
      ar?: string;
      en?: string;
      fr?: string;
    };
    image?: string;
    enable?: boolean;
  }>;
};

export type ScheduleListType = Array<Schedule>;

export type Schedule = {
  days?: string;
  indexes?: string;
  firstSessionStart: [number, number];
  firstSessionEnd: [number, number];
  secondSessionStart: [number, number];
  secondSessionEnd: [number, number];
  type: string;
};
