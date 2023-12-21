import React from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { BackIcon } from '@/theme/assets/svg';
import { useTheme } from "@/theme";
import ImageVariant from '@/components/atoms/ImageVariant/ImageVariant';
import { moderateScale } from '@/helpers/dim';

const Header = () => {
    const { images, layout, gutters } = useTheme();
    const navigation = useNavigation();

    const handleBackPress = () => {
    };

    const handleLanguageUpdate = () => {
    };

    return (
        <View style={[
            layout.fullWidth,
            layout.rowHCenter,
            layout.justifyBetween,
            gutters.paddingHorizontal_16,
            gutters.paddingVertical_10]}>
            <TouchableOpacity onPress={handleBackPress} style={gutters.padding_10}>
                <BackIcon />
            </TouchableOpacity>
            <ImageVariant
                source={images.logo}
                style={[
                    layout.z1, layout.itemsCenter, styles.topImage]}
            />
            <TouchableOpacity onPress={handleLanguageUpdate} style={gutters.padding_10}>
                <ImageVariant source={images.translate} width={moderateScale(15)} height={moderateScale(10)}/>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    topImage: {
        height: moderateScale(53),
        width: moderateScale(91),
        resizeMode: 'contain',
    },
});

export default Header;
