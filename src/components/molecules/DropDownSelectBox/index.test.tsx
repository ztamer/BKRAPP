import React from 'react';
import { fireEvent } from '@testing-library/react-native';
import { customRender } from '@/helpers/test-utils';
import { TestIDs } from '@/enums/TestIDs';
import DropDownSelectBox from './index';

jest.mock('@/components/atoms/Icons', () => ({
  // eslint-disable-next-line react/jsx-no-useless-fragment
  ArrowPointIcon: () => <></>, // Replace with a suitable mock for ArrowPointIcon
  // eslint-disable-next-line react/jsx-no-useless-fragment
  CloseIcon: () => <></>, // Replace with a suitable mock for CloseIcon
  // eslint-disable-next-line react/jsx-no-useless-fragment
  SearchIcon: () => <></>, // Replace with a suitable mock for SearchIcon
}));
const mockData = [
  { key: '1', value: 'Option 1' },
  { key: '2', value: 'Option 2' },
  { key: '3', value: 'Option 3' },
];

describe('DropDownSelectBox', () => {
  test('renders correctly', () => {
    const { getByTestId } = customRender(
      <DropDownSelectBox data={mockData} setSelected={() => {}} />,
    );
    expect(getByTestId(TestIDs.DROPDOWN_INPUT_PLACEHOLDER)).toBeDefined();
  });

  test('selects an option', () => {
    const { getByTestId, queryByText } = customRender(
      <DropDownSelectBox data={mockData} setSelected={() => {}} />,
    );

    // Open the dropdown
    fireEvent.press(getByTestId(TestIDs.DROPDOWN_INPUT_PLACEHOLDER));
    const modal = getByTestId(TestIDs.DROPDOWN_MODAL);
    expect(modal).toBeDefined();
    const optionToSelect = queryByText('Option 1');
    expect(optionToSelect).toBeDefined();
    if (optionToSelect) {
      fireEvent.press(optionToSelect);
      expect(optionToSelect).toBeDefined();
    }
    fireEvent.press(getByTestId(TestIDs.DROPDOWN_INPUT_PLACEHOLDER));
  });
});
