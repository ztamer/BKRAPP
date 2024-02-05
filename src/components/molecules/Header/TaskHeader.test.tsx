import React from 'react';
import { customRender } from '@/helpers/test-utils';
import { waitFor } from '@testing-library/react-native';
import { TaskHeader } from '@/components/molecules';
import { HeaderProps } from './TaskHeader';

describe('TaskHeader', () => {
  const mockData: HeaderProps['data'] = {
    tasks: [
      { taskName: 'Task 1' },
      { taskName: 'Task 2' },
      { taskName: 'Task 3' },
    ],
  };
  const renderComponent = (data: HeaderProps['data']) => {
    return customRender(<TaskHeader data={data} />);
  };

  it('renders correctly', () => {
    const { getByText } = customRender(<TaskHeader data={mockData} />);
    expect(getByText('Task 1')).toBeTruthy();
    expect(getByText('Task 2')).toBeTruthy();
    expect(getByText('Task 3')).toBeTruthy();
  });

  it('renders the correct number of tasks', async () => {
    const { getAllByTestId } = renderComponent(mockData);

    await waitFor(() => {
      const taskTextElements = getAllByTestId(/^task-text-\d+$/);
      // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
      expect(taskTextElements).toHaveLength(mockData.tasks.length);
    });
  });

  it('applies styling correctly', () => {
    const { getByTestId } = renderComponent(mockData);
    const taskNameContainer = getByTestId('task-name-container-0');
    expect(taskNameContainer).toHaveStyle({
      width: 10,
      height: 10,
    });
  });

  it('renders the correct number of separators', async () => {
    const { getAllByTestId } = renderComponent(mockData);

    await waitFor(() => {
      const separators = getAllByTestId(/^separator-\d+$/);
      expect(separators).toHaveLength(mockData.tasks.length - 1);
    });
  });

  it('handles empty data', () => {
    const { queryByText } = renderComponent([]);

    // Ensure that no tasks are rendered
    expect(queryByText('Task 1')).toBeNull();
    expect(queryByText('Task 2')).toBeNull();
    expect(queryByText('Task 3')).toBeNull();
  });
});
