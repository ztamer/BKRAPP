import React from 'react';
import { render } from '@testing-library/react-native';
import { TestIDs } from '@/enums/TestIDs';
import ImageVariant from './ImageVariant';

jest.mock('@/theme', () => ({
  useTheme: jest.fn(() => ({ variant: 'custom' })),
}));

describe('ImageVariant Component', () => {
  test('renders ImageVariant component with default source', () => {
    const { getByTestId } = render(
      <ImageVariant source={{ uri: 'default-source' }} />,
    );
    const image = getByTestId(TestIDs.VARIANT_IMAGE);

    expect(image).toBeTruthy();
    expect(image.props.source).toEqual({ uri: 'default-source' });
  });

  test('renders ImageVariant component with default source when custom source is not available', () => {
    const { getByTestId } = render(
      <ImageVariant source={{ uri: 'default-source' }} />,
    );
    const image = getByTestId(TestIDs.VARIANT_IMAGE);

    expect(image).toBeTruthy();
    expect(image.props.source).toEqual({ uri: 'default-source' });
  });
});
