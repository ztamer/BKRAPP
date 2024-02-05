import React, { FunctionComponent } from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@/theme';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { rgba } from 'polished';

export interface HeaderProps {
  data: any;
}
export const TaskHeader: FunctionComponent<HeaderProps> = ({ data }) => {
  const { layout, backgrounds, borders, gutters } = useTheme();
  if (!data || !data.tasks || data?.tasks?.length === 0) {
    return null;
  }
  return (
    <View
      testID={'task-container'}
      style={[layout.colHCenter, layout.itemsStart, layout.selfStart]}>
      {data?.tasks?.map((task: any, index: number) => {
        const isLast = data?.tasks?.length === index + 1;
        const taskTestId = `task-text-${index}`;
        return (
          <View
            key={`Step-${index + 1}`}
            style={[layout.colHCenter, layout.itemsStart]}>
            <View style={[layout.row, layout.center]}>
              <View
                style={[
                  styles.taskNameContainer,
                  borders.rounded_4,
                  isLast ? backgrounds.primary : backgrounds.grayDark,
                ]}
                testID={`task-name-container-${index}`}
              />
              <BaseText
                style={gutters.marginLeft_10}
                color={isLast ? 'primary' : 'grayDark'}
                weight={TextWeight.Bold}
                variant={TextVariant.H3}
                testID={taskTestId}>
                {task?.taskName ? task?.taskName : ''}
              </BaseText>
            </View>
            {!isLast && (
              <View style={[gutters.paddingLeft_5]}>
                <View
                  style={[
                    layout.center,
                    styles.separator,
                    {
                      backgroundColor: rgba(
                        backgrounds.grayDark.backgroundColor,
                        0.49,
                      ),
                    },
                  ]}
                  testID={`separator-${index}`}
                />
              </View>
            )}
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  taskNameContainer: {
    width: 10,
    height: 10,
  },
  separator: {
    width: 1,
    height: 15,
  },
});
export default TaskHeader;
