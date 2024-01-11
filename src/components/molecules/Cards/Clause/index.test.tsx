import React from 'react';
import Clause from '@/components/molecules/Cards/Clause/index';
import { customRender } from '@/helpers/test-utils';

describe('Clause Component', () => {
  test('renders correctly with default props', () => {
    const { getByText } = customRender(
      <Clause title={'Test Title'} descriptiveText={'Test Descriptive Text'} />,
    );
    const titleElement = getByText('Test Title');
    const descriptiveTextElement = getByText('Test Descriptive Text');

    expect(titleElement).toBeTruthy();
    expect(descriptiveTextElement).toBeTruthy();
  });

  test('renders correctly with index prop', () => {
    const { getByText } = customRender(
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
