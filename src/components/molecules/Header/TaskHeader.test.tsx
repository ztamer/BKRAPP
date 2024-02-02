import React from 'react';
import { customRender } from '@/helpers/test-utils';
import TaskHeader, { HeaderProps } from './TaskHeader';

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

    // You can customize the test based on your component's rendering
    expect(getByText('Task 1')).toBeTruthy();
    expect(getByText('Task 2')).toBeTruthy();
    expect(getByText('Task 3')).toBeTruthy();
  });

  it('renders the correct number of tasks', () => {
    const { getAllByTestId } = renderComponent(mockData);

    // Assuming you have a test ID for the task containers
    const taskContainers = getAllByTestId('task-container');
    expect(taskContainers).toHaveLength(mockData.tasks.length);
  });

  it('applies styling correctly', () => {
    const { getByTestId } = renderComponent(mockData);

    // Assuming you have a test ID for a styled element
    const taskNameContainer = getByTestId('task-name-container-0');
    expect(taskNameContainer).toHaveStyle({
      width: 10,
      height: 10,
      // Add more styles as needed
    });
  });

  it('renders separators between tasks', () => {
    const { getAllByTestId } = renderComponent(mockData);

    // Assuming you have a test ID for the separator
    const separators = getAllByTestId('separator');
    expect(separators).toHaveLength(mockData.tasks.length - 1);
  });

  it('handles empty data', () => {
    const { queryByText } = renderComponent({ tasks: [] });

    // Ensure that no tasks are rendered
    expect(queryByText('Task 1')).toBeNull();
    expect(queryByText('Task 2')).toBeNull();
    expect(queryByText('Task 3')).toBeNull();
  });
});
