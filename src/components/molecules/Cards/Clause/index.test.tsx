import React from 'react';
import { render } from '@testing-library/react-native';
import Clause from '@/components/molecules/Cards/Clause/index';

jest.mock('@/theme', () => ({
  useTheme: jest.fn(),
}));
describe('Clause Component', () => {
  test('renders correctly with default props', () => {
    const { getByText } = render(
      <Clause title={'Test Title'} descriptiveText={'Test Descriptive Text'} />,
    );
    const titleElement = getByText('Test Title');
    const descriptiveTextElement = getByText('Test Descriptive Text');

    expect(titleElement).toBeTruthy();
    expect(descriptiveTextElement).toBeTruthy();
  });

  test('renders correctly with index prop', () => {
    const { getByText } = render(
      <Clause
        index={1}
        title={'Test Title'}
        descriptiveText={'Test Descriptive Text'}
      />,
    );
    const titleElement = getByText('1 Test Title');
    const descriptiveTextElement = getByText('Test Descriptive Text');

    expect(titleElement).toBeTruthy();
    expect(descriptiveTextElement).toBeTruthy();
  });
});
