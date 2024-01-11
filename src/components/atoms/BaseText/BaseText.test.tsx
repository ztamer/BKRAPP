import React from 'react';
import { customRender } from '@/helpers/test-utils';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from './BaseText';

describe('BaseText Component', () => {
  test('renders correctly with default props', () => {
    const { getByText } = customRender(<BaseText>Test Text</BaseText>);
    const textElement = getByText('Test Text');

    expect(textElement).toBeTruthy();
  });

  test('renders correctly with custom variant, weight, and color', () => {
    const { getByText } = customRender(
      <BaseText
        variant={TextVariant.H2}
        weight={TextWeight.Bold}
        color={'light'}>
        Custom Text
      </BaseText>,
    );
    const textElement = getByText('Custom Text');

    expect(textElement).toBeTruthy();
    expect(textElement).toHaveStyle({
      fontSize: 18,
      color: '#FFFFFF',
    });
  });
});
