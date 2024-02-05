import React from 'react';
import { fireEvent, waitFor } from '@testing-library/react-native';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { TestIDs } from '@/enums/TestIDs';
import { Text } from 'react-native';
import { customRender } from '@/helpers/test-utils';
import ModalHeader from './ModalHeader';

jest.mock('@gorhom/bottom-sheet', () => ({
  ...jest.requireActual('@gorhom/bottom-sheet'),
  useBottomSheetModal: jest.fn(() => ({
    dismissAll: jest.fn(),
  })),
}));

jest.mock('@/components/atoms/Icons', () => ({
  CloseIcon: () => null, // or any other appropriate component or code
}));
describe('ModalHeader', () => {
  const renderComponent = (props = {}) => {
    const defaultProps = {
      title: 'Test Title',
      ...props,
    };

    return customRender(
      <BottomSheetModalProvider>
        <ModalHeader {...defaultProps} />
      </BottomSheetModalProvider>,
    );
  };

  it('renders correctly with default props', () => {
    const { getByTestId, getByText } = renderComponent();

    expect(getByTestId(TestIDs.MODAL_HEADER_COMPONENT)).toBeTruthy();
    expect(getByText('Test Title')).toBeTruthy();
    expect(getByTestId(TestIDs.CLOSE_ICON)).toBeTruthy();
  });

  it('renders correctly with custom title', () => {
    const customTitle = <Text>Custom Title</Text>;
    const { getByTestId, getByText } = renderComponent({ customTitle });

    expect(getByTestId(TestIDs.MODAL_HEADER_COMPONENT)).toBeTruthy();
    expect(getByTestId(TestIDs.CLOSE_ICON)).toBeTruthy();
    expect(getByText('Custom Title')).toBeTruthy();
  });

  it('calls onCustomClose when close icon is pressed', async () => {
    const onCustomClose = jest.fn();
    const { getByTestId } = renderComponent({ onCustomClose });

    fireEvent.press(getByTestId(TestIDs.CLOSE_ICON));

    // Wait for the component to update
    await waitFor(() => {
      expect(onCustomClose).toHaveBeenCalledTimes(1);
    });
  });

  it('displays close icon with custom dimensions', async () => {
    const { getByTestId } = renderComponent({ closeIconDimension: 24 });
    await waitFor(() => {
      const closeIcon = getByTestId(TestIDs.CLOSE_ICON);
      expect(closeIcon).toBeTruthy();
      const closeBtn = closeIcon.props.children[0];
      expect(closeBtn.props.height).toBe(24);
      expect(closeBtn.props.width).toBe(24);
    });
  });
});
