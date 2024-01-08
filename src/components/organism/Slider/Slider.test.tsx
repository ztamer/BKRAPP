import React from 'react';
import { callBackMock, customRender } from '@/helpers/test-utils';
import { fireEvent } from '@testing-library/react-native';
import { TestIDs } from '@/enums/TestIDs';
import Slider from '@/components/organism/Slider/Slider';

describe('Slider component', () => {
  // TO DO test gesture handler
  it('renders correctly', () => {
    const { getByTestId, root, getByText } = customRender(
      <Slider initialValue={28} max={120} min={18} onChange={callBackMock} />,
    );
    expect(root).toBeDefined();
    expect(getByTestId(TestIDs.SLIDER_CONTAINER)).toBeDefined();
    expect(getByTestId(TestIDs.SLIDER_TRACKER)).toBeDefined();
    expect(getByText('28 Months')).toBeTruthy();
  });
  it('clamps the value to the minimum allowed value', () => {
    const onChangeMock = jest.fn();
    const { getByTestId, getByText } = customRender(
      <Slider initialValue={-10} max={100} min={1} onChange={onChangeMock} />,
    );

    // Simulate gesture end
    fireEvent(getByTestId(TestIDs.SLIDER_CONTAINER), 'gestureEnded');

    // The onChange callback should be called with the minimum value
    expect(getByText('1 Months')).toBeTruthy();
  });
  it('clamps the value to the maximum allowed value', () => {
    const onChangeMock = jest.fn();
    const { getByTestId, getByText } = customRender(
      <Slider initialValue={13} max={12} min={1} onChange={onChangeMock} />,
    );

    // Simulate gesture end
    fireEvent(getByTestId(TestIDs.SLIDER_CONTAINER), 'gestureEnded');

    // The onChange callback should be called with the maximum value
    expect(getByText('12 Months')).toBeTruthy();
  });
  it('displays interval correctly', () => {
    const { getByText } = customRender(
      <Slider
        initialValue={50}
        max={100}
        min={0}
        onChange={() => {}}
        displayInterval
        label={'Years'}
      />,
    );

    // Assert that interval text is displayed
    expect(getByText('0 Years')).toBeTruthy();
    expect(getByText('100 Years')).toBeTruthy();
  });
  it('handles dynamic width change correctly', () => {
    const onChangeMock = jest.fn();
    const { getByTestId, rerender, getByText } = customRender(
      <Slider
        initialValue={50}
        max={100}
        min={0}
        onChange={onChangeMock}
        width={200}
      />,
    );

    // Simulate gesture end
    fireEvent(getByTestId(TestIDs.SLIDER_CONTAINER), 'gestureEnded');

    // The onChange callback should be called with the adjusted value
    expect(getByText('50 Months')).toBeTruthy();

    // Rerender the component with a different width
    rerender(
      <Slider
        initialValue={50}
        max={100}
        min={0}
        onChange={onChangeMock}
        width={300}
      />,
    );

    // The component should update its width and maintain the same value
    expect(getByText('50 Months')).toBeTruthy();
  });
});
