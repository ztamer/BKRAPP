import React from 'react';
import { customRender } from '@/helpers/test-utils';
import { TestIDs } from '@/enums/TestIDs';
import { waitFor } from '@testing-library/react-native';
import { EducationalOffer } from '@/__mocks__/home';
import BestDealsSection from './BestDealsSection';

jest.mock('@/components/atoms', () => {
  const ActualBaseButton = jest.requireActual('@/components/atoms');
  return {
    ...ActualBaseButton,
    __esModule: true,
    default: jest
      .fn()
      .mockImplementation(props => <ActualBaseButton {...props} />),
  };
});
const mockBestDeals: EducationalOffer[] = [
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
];
const onPressMock = jest.fn();
describe('BestDealsSection', () => {
  it('renders without crashing', () => {
    const { getByTestId } = customRender(
      <BestDealsSection onPress={() => {}} />,
    );
    const carousel = getByTestId(TestIDs.CAROUSEL);
    expect(carousel).toBeDefined();
  });
  it('correctly renders animated values', async () => {
    const { getByTestId } = customRender(
      <BestDealsSection onPress={() => {}} />,
    );
    await waitFor(() => {
      const dot0 = getByTestId(`${TestIDs.DOT_PREFIX}-0`);
      const dot1 = getByTestId(`${TestIDs.DOT_PREFIX}-1`);
      const dot2 = getByTestId(`${TestIDs.DOT_PREFIX}-2`);
      expect(dot0).toBeDefined();
      expect(dot1).toBeDefined();
      expect(dot2).toBeDefined();
    });
  });
  it('renders details section for each item in BEST_DEALS array', async () => {
    const { getByTestId } = customRender(
      <BestDealsSection
        onPress={onPressMock}
        showDetailsSection
        exploreMoreBtn={false}
      />,
    );
    await waitFor(() => {
      const section0 = getByTestId(`__CAROUSEL_ITEM_0_NOT_READY__`);
      const section1 = getByTestId(`__CAROUSEL_ITEM_1_NOT_READY__`);
      expect(section0).toBeDefined();
      expect(section1).toBeDefined();
    });
  });

  it('does not render details section when showDetailsSection is false', () => {
    const { queryByTestId } = customRender(
      <BestDealsSection onPress={() => {}} showDetailsSection={false} />,
    );
    const detailsSection = queryByTestId(TestIDs.SHOW_DETAILS_SECTION);
    expect(detailsSection).toBeNull();
  });

  it('rendered carrousel items should be equal to data length if it is provided', () => {
    const { toJSON } = customRender(
      <BestDealsSection
        onPress={onPressMock}
        showDetailsSection
        data={mockBestDeals}
      />,
    );
    const carousel = toJSON();
    let itemsLength = 0;
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    if (Array.isArray(carousel?.children)) {
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      const carouselChildren = carousel?.children[0]?.children;
      carouselChildren.forEach((item: any) => {
        if (item?.children && Array.isArray(item.children)) {
          itemsLength += item.children.length;
        }
      });
    }
    expect(itemsLength).toBe(mockBestDeals.length);
  });
});
