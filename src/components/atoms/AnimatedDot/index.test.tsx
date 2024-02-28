import React from 'react';
import { render } from '@testing-library/react-native';
import { useSharedValue } from 'react-native-reanimated';
import { ReactTestRendererJSON } from 'react-test-renderer';
import AnimatedDot from './index';

describe('AnimatedDot', () => {
  const progressValue = useSharedValue<number>(0);
  it('renders without crashing', () => {
    const { toJSON } = render(
      <AnimatedDot index={0} style={{}} progress={progressValue} scaleDots />,
    );
    expect(toJSON()).toMatchSnapshot();
  });
  it('renders with correct opacity and scale when scaleDots is false', () => {
    const { toJSON } = render(
      <AnimatedDot
        index={0}
        style={{}}
        progress={progressValue}
        scaleDots={false}
      />,
    );
    const dot = toJSON() as ReactTestRendererJSON;
    const propTransformStyle = { ...dot?.props?.style };
    const transform = propTransformStyle['1']?.transform;
    expect(transform[0]?.scale).toBe(1);
  });

  it('renders with correct opacity and scale when scaleDots is true', () => {
    const { toJSON } = render(
      <AnimatedDot index={0} style={{}} progress={progressValue} scaleDots />,
    );
    const dot = toJSON() as ReactTestRendererJSON;
    const propTransformStyle = { ...dot?.props?.style };
    const transform = propTransformStyle['1']?.transform;
    expect(transform[0]?.scale).toBe(undefined);
  });

  it('renders with correct selected dot color', () => {
    const { toJSON } = render(
      <AnimatedDot index={0} style={{}} progress={progressValue} scaleDots />,
    );
    const dot = toJSON() as ReactTestRendererJSON;
    const propTransformStyle = { ...dot?.props?.style };
    const backgroundColor = propTransformStyle['1']?.backgroundColor;
    expect(backgroundColor).toBe('#0F4B8D');
  });

  it('renders with correct additional style', () => {
    const { toJSON } = render(
      <AnimatedDot
        index={0}
        style={{
          width: 10,
          height: 10,
          borderRadius: 15,
          marginRight: 2,
          marginLeft: 2,
        }}
        progress={progressValue}
        scaleDots
      />,
    );
    const dot = toJSON() as ReactTestRendererJSON;
    const propTransformStyle = { ...dot?.props?.style };
    const style = propTransformStyle['0'];
    expect(style.width).toBeCloseTo(10);
    expect(style.height).toBeCloseTo(10);
    expect(style.borderRadius).toBeCloseTo(15);
    expect(style.marginRight).toBeCloseTo(2);
    expect(style.marginLeft).toBeCloseTo(2);
  });
});
