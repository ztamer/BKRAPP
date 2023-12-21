import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Header = () => {
    const navigation = useNavigation();

    const handleBackPress = () => {
        // Implement your navigation logic for the back button
        // For example, you can use navigation.goBack()
    };

    const handleLanguageUpdate = () => {
        // Implement your logic for language update
        // For example, you can toggle between languages
    };

    return (
        <View style={styles.headerContainer}>
            {/* Back button */}
            <TouchableOpacity onPress={handleBackPress} style={styles.iconContainer}>
                {/* Add your back button icon */}
                <Image source={require('./path-to-back-icon.png')} style={styles.icon} />
            </TouchableOpacity>

            {/* Logo (centered) */}
            <View style={styles.logoContainer}>
                {/* Add your logo component or image */}
                <Text style={styles.logoText}>Your Logo</Text>
            </View>

            {/* Language update icon */}
            <TouchableOpacity onPress={handleLanguageUpdate} style={styles.iconContainer}>
                {/* Add your language update icon */}
                <Image source={require('./path-to-language-icon.png')} style={styles.icon} />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: '#ffffff', // Change the background color as needed
        borderBottomWidth: 1,
        borderBottomColor: '#e0e0e0', // Change the border color as needed
    },
    iconContainer: {
        padding: 8,
    },
    icon: {
        width: 24,
        height: 24,
        resizeMode: 'contain',
    },
    logoContainer: {
        flex: 1,
        alignItems: 'center',
    },
    logoText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
});

export default Header;
