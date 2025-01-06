import React, {
  forwardRef,
  ReactNode,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import {
  Animated,
  StyleProp,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import Accordion, { AccordionRef } from '../Accordion';
import { BaseText, TextVariant } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import { DropDownArrowIconRequestDetails } from '@/components/atoms/Icons';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

const AccordionWithButton = forwardRef(
  (
    {
      label,
      children,
      defaultOpen = false,
      customStyles,
      customButtonStyles,
    }: {
      label: string;
      children: ReactNode;
      customStyles?: StyleProp<ViewStyle>;
      customButtonStyles?: StyleProp<ViewStyle>;
      defaultOpen?: boolean;
      // isLoading?: boolean;
    },
    ref,
  ) => {
    const { layout } = useTheme();
    const { isRTL } = useLanguageOrientation();

    const accordionRef = useRef<AccordionRef>(null);

    const [isAccordionOpen, setIsAccordionOpen] = useState(defaultOpen);

    useImperativeHandle(ref, () => ({
      toggleAccordion: handleToggleAccordion,
    }));

    const handleToggleAccordion = () => {
      if (!accordionRef.current) return;

      accordionRef.current.toggleAccordion();
      setIsAccordionOpen(prev => !prev);
    };

    // eslint-disable-next-line react-compiler/react-compiler
    const rotateAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.timing(rotateAnim, {
        toValue: isAccordionOpen ? 1 : 0,
        duration: 300,
        useNativeDriver: true,
      }).start();
    }, [isAccordionOpen, rotateAnim]);

    // eslint-disable-next-line react-compiler/react-compiler
    const rotate = rotateAnim.interpolate({
      inputRange: [0, 1],
      outputRange: ['180deg', '0deg'],
    });

    return (
      <View style={customStyles}>
        <TouchableOpacity
          onPress={() => handleToggleAccordion()}
          style={[
            layout.row,
            layout.justifyBetween,
            isRTL && layout.rowReverse,
            customButtonStyles,
          ]}>
          <BaseText variant={TextVariant.H1}>{label}</BaseText>
          <Animated.View style={{ transform: [{ rotate }] }}>
            <DropDownArrowIconRequestDetails />
          </Animated.View>
        </TouchableOpacity>
        <Accordion ref={accordionRef} defaultOpen={defaultOpen}>
          {children}
        </Accordion>
      </View>
    );
  },
);

export default AccordionWithButton;
