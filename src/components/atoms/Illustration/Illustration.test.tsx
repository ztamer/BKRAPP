import React from 'react';
import { IllustrationName, IllustrationSize } from '@/enums/Illustration';
import { Illustration } from '@/components/atoms';
import { TestIDs } from '@/enums/TestIDs';
import { render } from '@testing-library/react-native';

jest.mock('@/theme', () => ({
  useTheme: jest.fn(() => ({
    images: {
      illustration: {
        illustrationName1: require('../../../__mocks__/images/home/BIS.png'),
        illustrationName2: require('../../../__mocks__/images/home/DIS.png'),
      },
    },
  })),
}));

jest.mock('@/types/guards/image', () => ({
  isImageSourcePropType: jest.fn(() => true),
}));
describe('Illustration Component', () => {
  test('renders correctly with default props', () => {
    const { getByTestId } = render(
      <Illustration name={IllustrationName.NO_DATA_FOUND} />,
    );
    const illustrationElement = getByTestId(TestIDs.ILLUSTRATION);

    expect(illustrationElement).toBeTruthy();
  });

  test('renders default image when name is not provided or invalid', () => {
    const { getByTestId } = render(<Illustration name={'this_is_invalid'} />);
    const illustrationElement = getByTestId(TestIDs.ILLUSTRATION);

    expect(illustrationElement).toBeTruthy();
  });

  test('renders default image when isImageSourcePropType returns false', () => {
    // Mock isImageSourcePropType to return false
    jest.mock('@/types/guards/image', () => ({
      isImageSourcePropType: jest.fn(() => false),
    }));

    const { getByTestId } = render(
      <Illustration name={IllustrationName.NO_DATA_FOUND} />,
    );
    const illustrationElement = getByTestId(TestIDs.ILLUSTRATION);

    expect(illustrationElement).toBeTruthy();
  });

  test('renders with custom size', () => {
    const customSize = IllustrationSize.M;
    const { getByTestId } = render(
      <Illustration name={IllustrationName.NO_DATA_FOUND} size={customSize} />,
    );
    const illustrationElement = getByTestId(TestIDs.ILLUSTRATION);

    expect(illustrationElement).toBeTruthy();
    expect(illustrationElement).toHaveStyle({
      width: customSize,
      height: customSize * 0.8,
    });
  });
});
