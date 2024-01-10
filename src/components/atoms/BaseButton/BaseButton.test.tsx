import React from 'react';
import { fireEvent } from '@testing-library/react-native';
import { customRender } from '@/helpers/test-utils';
import BaseButton from './BaseButton';

describe('BaseButton Component', () => {
  test('renders correctly with default props', () => {
    const { getByText } = customRender(
      <BaseButton label={'Test Button'} onPress={() => {}} />,
    );
    const buttonElement = getByText('Test Button');

    expect(buttonElement).toBeTruthy();
  });

  test('calls onPress when button is pressed', () => {
    const mockOnPress = jest.fn();
    const { getByText } = customRender(
      <BaseButton label={'Test Button'} onPress={mockOnPress} />,
    );
    const buttonElement = getByText('Test Button');

    fireEvent.press(buttonElement);

    expect(mockOnPress).toHaveBeenCalled();
  });
});
