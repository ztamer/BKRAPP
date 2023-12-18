import React, { useRef } from 'react';
import { SafeScreen } from '@/components/template';
import {
    StyleSheet,
    Text,
    View,
} from 'react-native';

import Carousel, {
    ICarouselInstance,
} from 'react-native-reanimated-carousel';
import { Dim } from '@/helpers/dim';

const CARD_WIDTH = Dim.getHorizontalDimension(315);
const CARD_HEIGHT = Dim.getDimension(539);
const TipsScreen = () => {

    const carouselRef = useRef<ICarouselInstance | null>(null);

    return (
        <SafeScreen>
        <View
            style={[StyleSheet.absoluteFillObject]}>
            <Text>first tip</Text>
        </View>


        </SafeScreen>
    );
};

export default TipsScreen;
