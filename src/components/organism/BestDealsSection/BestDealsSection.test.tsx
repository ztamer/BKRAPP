import React from 'react';
import { customRender } from '@/helpers/test-utils';
import { TestIDs } from '@/enums/TestIDs';
import { waitFor } from '@testing-library/react-native';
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
      // Assuming there are three dots rendered by the component
      const dot0 = getByTestId(`${TestIDs.DOT_PREFIX}-0`);
      const dot1 = getByTestId(`${TestIDs.DOT_PREFIX}-1`);
      const dot2 = getByTestId(`${TestIDs.DOT_PREFIX}-2`);

      expect(dot0).toBeDefined();

      expect(dot1).toBeDefined();

      expect(dot2).toBeDefined();
    });
  });
});
