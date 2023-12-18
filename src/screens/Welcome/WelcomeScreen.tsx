import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SafeScreen from '@/components/template/SafeScreen/SafeScreen';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import ImageVariant from '@/components/atoms/ImageVariant/ImageVariant';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';

type WelcomeScreenNavigationProp = StackNavigationProp<
    ApplicationStackParamList,
    'WelcomeScreen'
>;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    centeredImage: {
        marginTop: 20,
        width: 150,
        height: 150,
        resizeMode: 'contain',
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 20,
    },
    subText: {
        fontSize: 16,
        color: '#888',
        marginTop: 10,
    },
});

const WelcomeScreen: React.FC = () => {
    const navigation = useNavigation<WelcomeScreenNavigationProp>();

    const handleButtonPress = () => {
        navigation.navigate('Scanner');
    };

    return (
        <SafeScreen>
            <View style={styles.container}>
                <ImageVariant
                    source={require('../../theme/assets/images/welcome/welcome-1.png')}
                    style={styles.centeredImage}
                />
                <Text style={styles.text}>Welcome to My App</Text>
                <Text style={styles.subText}>Explore the amazing features!</Text>
                <BaseButton onPress={handleButtonPress} label="Get Started" />
            </View>
        </SafeScreen>
    );
};

export default WelcomeScreen;
