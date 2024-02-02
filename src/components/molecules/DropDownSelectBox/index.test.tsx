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
  test('renders with default placeholder', () => {
    const { getByTestId } = customRender(
      <DropDownSelectBox data={mockData} setSelected={() => {}} />,
    );
    const placeholderText = 'Select option';
    const textComponent = getByTestId(TestIDs.DROPDOWN_INPUT_TEXT_PLACEHOLDER);
    expect(textComponent.props.children).toBe(placeholderText);
  });

  test('renders with custom placeholder', () => {
    const customPlaceholder = 'Choose an option';
    const { getByTestId } = customRender(
      <DropDownSelectBox
        data={mockData}
        setSelected={() => {}}
        placeholder={customPlaceholder}
      />,
    );
    const textComponent = getByTestId(TestIDs.DROPDOWN_INPUT_TEXT_PLACEHOLDER);
    expect(textComponent.props.children).toBe(customPlaceholder);
  });

  test('renders without search icon', () => {
    const { queryByTestId } = customRender(
      <DropDownSelectBox data={mockData} setSelected={() => {}} />,
    );
    expect(queryByTestId(TestIDs.DROPDOWN_SEARCH_INPUT)).toBeNull();
  });
  test('renders with pre-selected option', () => {
    const selectedOption = mockData[1];
    const { queryByTestId, queryByText } = customRender(
      <DropDownSelectBox
        data={mockData}
        setSelected={() => {}}
        defaultOption={selectedOption}
      />,
    );

    const dropdownInputPlaceholder = queryByTestId(
      TestIDs.DROPDOWN_INPUT_PLACEHOLDER,
    );
    const selectedOptionTextElement = queryByText(selectedOption.value);
    expect(selectedOptionTextElement).toBeTruthy();
    expect(dropdownInputPlaceholder?.props.children[0].props.children).toEqual(
      selectedOptionTextElement?.props.children,
    );
  });

  test('calls onSelect callback when an option is selected', () => {
    const onSelectMock = jest.fn();
    const { getByTestId, queryByText } = customRender(
      <DropDownSelectBox
        data={mockData}
        setSelected={() => {}}
        onSelect={onSelectMock}
      />,
    );

    // Open the dropdown
    fireEvent.press(getByTestId(TestIDs.DROPDOWN_INPUT_PLACEHOLDER));
    const modal = getByTestId(TestIDs.DROPDOWN_MODAL);
    expect(modal).toBeDefined();

    // Select an option
    const optionToSelect = queryByText('Option 1');
    expect(optionToSelect).toBeDefined();
    if (optionToSelect) {
      fireEvent.press(optionToSelect);
    }

    // Check if onSelect is called
    expect(onSelectMock).toHaveBeenCalled();

    // Close the dropdown
    fireEvent.press(getByTestId(TestIDs.DROPDOWN_INPUT_PLACEHOLDER));
  });
});
