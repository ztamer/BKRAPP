import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import React, { useEffect } from 'react';
import { ActivityIndicator, StyleProp, TextStyle, View } from 'react-native';

import TaskContainer from './TaskContainer';

interface TaskProps {
  taskName: string;
  task: any;
  isLoading: any;
  title?: string;
  clear: any;
  subTitle?: string;
  complete?: boolean;
  onCustomEvent?: any;
  onProcessEnd?: () => void;
  change?: (event: any) => void;
  additionalData?: any;
  ocrUser?: any;
  setWebViewHeight?: any;
  titleStyle?: StyleProp<TextStyle>;
  subTitleStyle?: StyleProp<TextStyle>;
  bgColor?: string;
  submissionData?: any;
}
const TaskScreen = (props: TaskProps) => {
  const { layout, borders, gutters } = useTheme();
  useEffect(() => {
    console.log('nothing');
    return props?.clear;
  }, []);

  return (
    <View style={{ backgroundColor: props?.bgColor }}>
      {props?.title && (
        <View style={[gutters.marginTop_10, layout.center]}>
          <BaseText
            style={props?.titleStyle}
            variant={TextVariant.XL}
            weight={TextWeight.ExtraBold}
            textAlign={'center'}>
            {props?.title}
          </BaseText>
        </View>
      )}
      {props?.subTitle && (
        <BaseText
          style={[
            layout.center,
            gutters.marginHorizontal_24,
            props?.subTitleStyle,
          ]}
          variant={TextVariant.S}>
          {props?.subTitle}
        </BaseText>
      )}
      <View style={[borders.rounded_24, gutters.marginBottom_80]}>
        {props?.isLoading ? (
          <View style={[layout.flex_1, layout.justifyCenter]}>
            <ActivityIndicator size={'large'} />
          </View>
        ) : (
          <TaskContainer
            ocrUser={props?.ocrUser ? props?.ocrUser : null}
            complete={props?.complete}
            onCustomEvent={props?.onCustomEvent}
            onChange={props?.change}
            onProcessEnd={props?.onProcessEnd}
            additionalData={props?.additionalData}
            task={props?.task}
            name={props?.taskName}
            setWebViewHeight={props?.setWebViewHeight}
            submissionData={props?.submissionData}
            bgColor={props?.bgColor}
          />
        )}
      </View>
    </View>
  );
};

export default TaskScreen;
