import React from 'react';
import { IllustrationSize } from '@/enums/Illustration';
import { useTheme } from '@/theme';
import { Illustration } from '@/components/atoms';
import { render } from '@testing-library/react-native';
import { TestIDs } from '@/enums/TestIDs';

jest.mock('@/theme', () => ({
  useTheme: jest.fn(),
}));

const mockImages = {
  illustration: {
    illustrationName1: require('../../../__mocks__/images/home/BIS.png'),
    illustrationName2: require('../../../__mocks__/images/home/DIS.png'),
  },
};

describe('Illustration Component', () => {
  const mockUseTheme = useTheme as jest.MockedFunction<typeof useTheme>;
  mockUseTheme.mockReturnValue({ images: mockImages });

  test('renders correctly with default props', () => {
    const { getByTestId } = render(
      <Illustration name={mockImages.illustration.illustrationName1} />,
    );
    const illustrationElement = getByTestId(TestIDs.ILLUSTRATION);

    expect(illustrationElement).toBeTruthy();
  });

  test('renders correctly with custom size', () => {
    const { getByTestId } = render(
      <Illustration
        name={mockImages.illustration.illustrationName2}
        size={IllustrationSize.M}
      />,
    );
    const illustrationElement = getByTestId(TestIDs.ILLUSTRATION);

    expect(illustrationElement).toBeTruthy();
    expect(illustrationElement).toHaveStyle({
      width: IllustrationSize.M,
      height: IllustrationSize.M * 0.8,
    });
  });

  test('does not render when name is not provided or invalid', () => {
    const { queryByTestId } = render(<Illustration />);
    const illustrationElement = queryByTestId('illustration');

    expect(illustrationElement).toBeNull();
  });
});
