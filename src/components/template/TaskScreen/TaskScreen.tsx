import React, { useEffect } from 'react';
import { View } from 'react-native';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';

import TaskContainer from './TaskContainer';

interface TaskProps {
  taskName: string;
  task: any;
  isLoading: any;
  title?: string;
  clear: any;
  complete?: boolean;
  onCustomEvent?: any;
  additionalData?: any;
  ocrUser?: any;
  setWebViewHeight?: any;
}
const TaskScreen = (props: TaskProps) => {
  const { layout, borders, gutters } = useTheme();
  useEffect(() => {
    return props?.clear;
  }, []);

  return (
    <>
      <BaseText
        style={[layout.halfWidth, layout.selfCenter, layout.center]}
        variant={TextVariant.H1}>
        {props?.title}
      </BaseText>
      <View
        style={[
          borders.rounded_24,
          gutters.paddingVertical_32,
          layout.fullWidth,
        ]}>
        {props?.isLoading ? null : (
          <TaskContainer
            ocrUser={props?.ocrUser ? props?.ocrUser : null}
            complete={props?.complete}
            onCustomEvent={props?.onCustomEvent}
            additionalData={props?.additionalData}
            task={props?.task}
            name={props?.taskName}
            setWebViewHeight={props?.setWebViewHeight}
          />
        )}
      </View>
    </>
  );
};

export default React.memo(TaskScreen);
