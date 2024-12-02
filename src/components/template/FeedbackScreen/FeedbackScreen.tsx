import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { goBack } from '@/navigators/utils';
import { useTheme } from '@/theme';
import { ReactNode, PropsWithChildren } from 'react';
import { ImageSourcePropType, Pressable, View } from 'react-native';

interface IFeedbackScreenProps {
  title: string;
  image?: ImageSourcePropType;
  actions?: ReactNode;
  bgColor?: string;
  cancelText?: string;
  cancelAction?: () => void;
  flexGrow?: number;
}

const FeedbackScreen = ({
  title,
  image,
  actions,
  children,
  bgColor,
  cancelText,
  flexGrow = 0.8,
  cancelAction,
}: PropsWithChildren<IFeedbackScreenProps>) => {
  const { layout, gutters, backgrounds, fonts } = useTheme();

  return (
    <View
      style={[
        layout.flex_1,
        backgrounds.primaryLight300,
        gutters.paddingHorizontal_20,
        gutters.paddingVertical_20,
        { gap: 20 },
        bgColor ? { backgroundColor: bgColor } : undefined,
      ]}>
      <View
        style={[
          layout.flex_1,
          layout.itemsEnd,
          gutters.padding_10,
          { flexGrow },
        ]}>
        {cancelText && (
          <Pressable
            onPress={cancelAction || goBack}
            style={[layout.justifyCenter, { height: 30 }]}>
            <BaseText
              variant={TextVariant.H3}
              weight={TextWeight.SemiBold}
              color={'primary'}>
              {cancelText}
            </BaseText>
          </Pressable>
        )}
      </View>
      {image && (
        <View style={[layout.flex_1, layout.itemsCenter, layout.justifyCenter]}>
          <ImageVariant
            source={image}
            resizeMode={'contain'}
            style={[layout.fullHeight, layout.fullWidth]}
          />
        </View>
      )}

      <View style={[layout.flex_1, layout.itemsCenter]}>
        <BaseText style={fonts.alignCenter} variant={TextVariant.H1}>
          {title}
        </BaseText>
        {children}
      </View>
      <View style={[layout.flex_1, layout.itemsCenter, layout.justifyEnd]}>
        {actions}
      </View>
    </View>
  );
};

export default FeedbackScreen;
