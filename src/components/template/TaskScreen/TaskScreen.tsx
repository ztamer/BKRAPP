import React, { useEffect } from 'react';
import { ActivityIndicator, StyleProp, TextStyle, View } from 'react-native';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';

import TaskContainer from './TaskContainer';

interface TaskProps {
  taskName: string;
  task: any;
  isLoading: any;
  title?: string;
  subTitle?: string;
  clear: any;
  complete?: boolean;
  onCustomEvent?: any;
  onProcessEnd?: () => void;
  additionalData?: any;
  ocrUser?: any;
  setWebViewHeight?: any;
  titleStyle?: StyleProp<TextStyle>;
  subTitleStyle?: StyleProp<TextStyle>;
}
const TaskScreen = (props: TaskProps) => {
  const { layout, borders, gutters } = useTheme();
  useEffect(() => {
    return props?.clear;
  }, []);

  return (
    <>
      <View style={gutters.marginVertical_20}>
        <BaseText
          style={props?.titleStyle}
          variant={TextVariant.XL}
          weight={TextWeight.ExtraBold}
          textAlign={'center'}>
          {props?.title}
        </BaseText>
      </View>
      <BaseText
        style={[
          layout.halfWidth,
          layout.selfCenter,
          layout.center,
          props?.subTitleStyle,
        ]}
        variant={TextVariant.S}>
        {props?.subTitle}
      </BaseText>
      <View
        style={[
          borders.rounded_24,
          gutters.paddingVertical_5,
          layout.fullWidth,
          layout.fullHeight,
        ]}>
        {props?.isLoading ? (
          <View style={[layout.flex_1, layout.justifyCenter]}>
            <ActivityIndicator size={'large'} />
          </View>
        ) : (
          <TaskContainer
            ocrUser={props?.ocrUser ? props?.ocrUser : null}
            complete={props?.complete}
            onCustomEvent={props?.onCustomEvent}
            onProcessEnd={props?.onProcessEnd}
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
