import { ViewStyle } from 'react-native';
import { screen } from '@testing-library/react-native';

import { customRender } from '@/helpers/test-utils';
import Brand from './Brand';

describe('Brand component should render correctly', () => {
  test('with default props if not precises (height: 200, width: 200, resizeMode: "contain")', () => {
    customRender(<Brand />);

    const wrapper = screen.getByTestId('brand-img-wrapper');
    const img = screen.getByTestId('brand-img');

    // Props set correctly
    expect((wrapper.props.style as ViewStyle).height).toBe(200);
    expect((wrapper.props.style as ViewStyle).width).toBe(200);
    expect(img.props.resizeMode).toBe('contain');
  });

  test('with passed props', () => {
    customRender(<Brand height={100} width={100} mode={'cover'} />);

    const wrapper = screen.getByTestId('brand-img-wrapper');
    const img = screen.getByTestId('brand-img');

    expect((wrapper.props.style as ViewStyle).height).toBe(100);
    expect((wrapper.props.style as ViewStyle).width).toBe(100);
    expect(img.props.resizeMode).toBe('cover');
  });
});
