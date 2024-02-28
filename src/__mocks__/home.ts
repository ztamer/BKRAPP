export const CATEGORY_LIST = [
  { key: 'a', value: 'Liverpool international School' },
  { key: 'b', value: 'Dome International School' },
  { key: 'c', value: 'British International College' },
  { key: 'd', value: 'Digital school' },
];
export interface EducationalOffer {
  id: number;
  titleEN: string;
  titleAR: string;
  descriptionEN: string;
  descriptionAR: string;
  category: 'A' | 'B' | 'C';
}
export interface Featured {
  id: number;
  descriptionEN: string;
  descriptionAR: string;
}

export const BEST_DEALS: EducationalOffer[] = [
  {
    id: 1,
    titleEN: 'Back to School Discount',
    titleAR: 'خصم عودة للمدارس',
    descriptionEN:
      'Enroll now and get 15% off on tuition fees for the first semester.',
    descriptionAR:
      'سجل الآن واحصل على خصم 15% على رسوم الدراسة للفصل الدراسي الأول.',
    category: 'A',
  },
  {
    id: 2,
    titleEN: 'University Scholarship Program',
    titleAR: 'برنامج منح دراسية جامعية',
    descriptionEN:
      'Apply for our scholarship program and get financial aid for your university studies.',
    descriptionAR:
      'قدّم لبرنامج المنح الدراسية لدينا واحصل على مساعدة مالية لدراستك الجامعية.',
    category: 'B',
  },
  {
    id: 3,
    titleEN: 'Kindergarten Enrollment Promotion',
    titleAR: 'عرض تسجيل رياض الأطفال',
    descriptionEN:
      'Register your child now and receive a free month of tuition.',
    descriptionAR: 'سجل طفلك الآن واحصل على شهر دراسي مجاني.',
    category: 'C',
  },
  {
    id: 4,
    titleEN: 'Nursery Open House Discount',
    titleAR: 'خصم في يوم مفتوح للحضانة',
    descriptionEN:
      'Visit our nursery during the open house event and get 10% off on registration fees.',
    descriptionAR:
      'زوروا حضانتنا خلال حدث اليوم المفتوح واحصلوا على خصم 10% على رسوم التسجيل.',
    category: 'A',
  },
];

export const FEATURED: Featured[] = [
  {
    id: 1,
    descriptionEN:
      'Enroll now and get 15% off on tuition fees for the first semester.',
    descriptionAR:
      'سجل الآن واحصل على خصم 15% على رسوم الدراسة للفصل الدراسي الأول.',
  },
  {
    id: 2,
    descriptionEN:
      'Apply for our scholarship program and get financial aid for your university studies.',
    descriptionAR:
      'قدّم لبرنامج المنح الدراسية لدينا واحصل على مساعدة مالية لدراستك الجامعية.',
  },
  {
    id: 3,
    descriptionEN:
      'Register your child now and receive a free month of tuition.',
    descriptionAR: 'سجل طفلك الآن واحصل على شهر دراسي مجاني.',
  },
  {
    id: 4,
    descriptionEN:
      'Visit our nursery during the open house event and get 10% off on registration fees.',
    descriptionAR:
      'زوروا حضانتنا خلال حدث اليوم المفتوح واحصلوا على خصم 10% على رسوم التسجيل.',
  },
];
