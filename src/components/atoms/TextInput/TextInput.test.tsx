import React from 'react';
import { customRender } from '@/helpers/test-utils';
import { TestIDs } from '@/enums/TestIDs';
import TextInput from './TextInput';

describe('TextInput Component', () => {
  test('renders TextInput component', () => {
    const { getByTestId } = customRender(
      <TextInput value={TestIDs.CUSTOM_TEXT_INPUT} />,
    );
    const textInput = getByTestId('custom-text-input');
    expect(textInput).toBeTruthy();
  });

  test('displays error message when isError prop is true', () => {
    const { getByText } = customRender(
      <TextInput
        value={TestIDs.CUSTOM_TEXT_INPUT}
        isError
        errorMessage={'Test Error'}
      />,
    );
    const errorText = getByText('Test Error');
    expect(errorText).toBeTruthy();
  });

  test('does not display error message when isError prop is false', () => {
    const { queryByText } = customRender(
      <TextInput
        value={TestIDs.CUSTOM_TEXT_INPUT}
        isError={false}
        errorMessage={'Test Error'}
      />,
    );
    const errorText = queryByText('Test Error');
    expect(errorText).toBeNull();
  });

  test('renders label with asterisk (*) for required input', () => {
    const { getByText } = customRender(
      <TextInput
        value={TestIDs.CUSTOM_TEXT_INPUT}
        label={'Required Field'}
        required
      />,
    );
    const label = getByText('Required Field*');
    expect(label).toBeTruthy();
  });

  test('does not render asterisk (*) for non-required input', () => {
    const { getByText } = customRender(
      <TextInput
        value={TestIDs.CUSTOM_TEXT_INPUT}
        label={'Optional Field'}
        required={false}
      />,
    );
    const label = getByText('Optional Field');
    expect(label).toBeTruthy();
  });

  test('applies custom styles to TextInput', () => {
    const customStyle = {
      container: { borderColor: 'red' },
      text: { color: 'blue' },
    };

    const { getByTestId } = customRender(
      <TextInput value={TestIDs.CUSTOM_TEXT_INPUT} customStyle={customStyle} />,
    );
    const textInput = getByTestId(TestIDs.CUSTOM_TEXT_INPUT);
    const textInputContainer = getByTestId(TestIDs.TEXT_INPUT_CONTAINER);

    expect(textInputContainer).toHaveStyle({ borderColor: 'red' });
    expect(textInput).toHaveStyle({ color: 'blue' });
  });
});
