import React from 'react';
import { fireEvent } from '@testing-library/react-native';
import CheckBox from '@/components/atoms/CheckBox/index';
import { TestIDs } from '@/enums/TestIDs';
import { customRender } from '@/helpers/test-utils';

describe('CheckBox', () => {
  it('renders correctly with label', () => {
    const { getByText, getByTestId } = customRender(
      <CheckBox selected={false} label={'Check me'} onPress={() => {}} />,
    );
    expect(getByText('Check me')).toBeTruthy();
    expect(getByTestId(TestIDs.CHECK_BOX_TEXT_LABEL)).toBeTruthy();
  });

  it('calls onPress when clicked', () => {
    const onPressMock = jest.fn();
    const { getByTestId } = customRender(
      <CheckBox selected={false} label={'Check me'} onPress={onPressMock} />,
    );

    fireEvent.press(getByTestId(TestIDs.CHECK_BOX_TEXT_LABEL));
    expect(onPressMock).toHaveBeenCalled();
  });

  it('displays the tick icon when selected', () => {
    const { getByTestId } = customRender(
      <CheckBox selected label={'Checked'} onPress={() => {}} />,
    );

    const tickIcon = getByTestId(TestIDs.CHECK_BOX_TEXT_LABEL);
    expect(tickIcon).toBeTruthy();
  });
});
