import React from 'react';
import { callBackMock, customRender } from '@/helpers/test-utils';
import { TestIDs } from '@/enums/TestIDs';
import Slider from '@/components/organism/Slider/Slider';

describe('AgePicker component', () => {
  it('renders correctly', () => {
    const { getByTestId, root } = customRender(
      <Slider initialValue={28} max={18} min={120} onChange={callBackMock} />,
    );
    expect(root).toBeDefined();
    expect(getByTestId(TestIDs.SLIDER_CONTAINER)).toBeDefined();
  });
});
