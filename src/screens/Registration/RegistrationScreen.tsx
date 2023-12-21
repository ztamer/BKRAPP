import BuisnessProcessLayout from '@/components/template/BuisnessProcessLayout/BuisnessProcessLayout';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const RegistrationScreen = () => {
    return (
        <BuisnessProcessLayout>
            <Text style={styles.title}>Registration</Text>
            <Text style={styles.description}>
                Welcome to our app! Please fill in the registration form to get started.
            </Text>
            <Text style={styles.info}>
                Required fields include name, email, and password.
            </Text>
            <Text style={styles.note}>
                Note: Make sure to use a strong and secure password.
            </Text>
        </BuisnessProcessLayout>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 16,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 16,
    },
    description: {
        fontSize: 16,
        textAlign: 'center',
        marginBottom: 12,
    },
    info: {
        fontSize: 14,
        textAlign: 'center',
        marginBottom: 8,
    },
    note: {
        fontSize: 12,
        color: 'gray',
        textAlign: 'center',
    },
});

export default RegistrationScreen;
