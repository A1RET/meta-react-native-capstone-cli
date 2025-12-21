import type { User } from '../types';

import { useState, useContext } from 'react';
import {
    View,
    Text,
    TextInput,
    Pressable,
    StyleSheet,
    Platform,
    KeyboardAvoidingView,
} from 'react-native';

import AuthContext from '../context/AuthContext';

import { validateEmail, validateName } from '../utils';

export default function Onboarding() {
    const [firstName, setFirstName] = useState('');
    const [email, setEmail] = useState('');

    const isValidName = validateName(firstName);
    const isValidEmail = validateEmail(email);

    const { onboard } = useContext(AuthContext);

    const handleNext = async () => {
        const data: User = { firstName, email, lastName: '', phone: '', photo: '' };

        onboard(data);
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <View style={styles.main}>
                <View style={styles.textBlock}>
                    <Text style={styles.title}>Let us get to know you</Text>
                </View>
                <View style={styles.form}>
                    <TextInput
                        value={firstName}
                        onChangeText={setFirstName}
                        placeholder="John"
                        style={styles.input}
                    />
                    <TextInput
                        value={email}
                        onChangeText={setEmail}
                        placeholder="example@example.com"
                        keyboardType="email-address"
                        style={styles.input}
                    />
                </View>
            </View>
            <View style={styles.bottom}>
                <Pressable
                    style={[
                        styles.button,
                        !isValidName || !isValidEmail ? styles.buttonDisabled : '',
                    ]}
                    onPress={handleNext}
                    disabled={!isValidName || !isValidEmail}
                >
                    <Text style={styles.buttonText}>Next</Text>
                </Pressable>
            </View>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    main: {
        flex: 1,
        alignItems: 'center',
        padding: 20,
    },
    textBlock: {
        flex: 1,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    form: {
        gap: 16,
        paddingVertical: 32,
        alignSelf: 'stretch',
    },
    input: {
        fontSize: 16,
        padding: 8,
        backgroundColor: '#EDEFEE',
    },
    button: {
        alignSelf: 'flex-end',
        backgroundColor: '#cad2d9',
        minWidth: 100,
        padding: 12,
        borderRadius: 8,
    },
    buttonDisabled: {
        opacity: 0.5,
    },
    buttonText: {
        fontSize: 16,
        color: '#333333',
        textAlign: 'center',
    },
    bottom: {
        padding: 40,
        backgroundColor: '#f1f4f7',
    },
});
