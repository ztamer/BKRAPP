import React from 'react';
import { render } from '@testing-library/react-native';
import { useSharedValue } from 'react-native-reanimated';
import AnimatedDot from './index';

describe('AnimatedDot', () => {
  const progressValue = useSharedValue<number>(0);
  it('renders without crashing', () => {
    const { toJSON } = render(
      <AnimatedDot index={0} style={{}} progress={progressValue} scaleDots />,
    );
    expect(toJSON()).toMatchSnapshot();
  });
});
