// Login screen with validation, keyboard handling, and navigation on success
import React, { useState } from 'react';
import {

    Text,
    StyleSheet,
    Image,
    Alert,
    ScrollView,
    KeyboardAvoidingView,
    View,
    Platform,
} from 'react-native';
import CommonInput from '../../../components/CommonInput';
import CommonButton from '../../../components/CommonButton';
import Loader from '../../../components/Loader';
import { Assets } from '../../../assets/assets';
import { validateEmail, validatePassword } from '../../../utils/validations';
import { width } from '../../../utils/dimensions';
import { login } from '../../../api/login';
import { saveData, StorageKeys } from '../../../utils/storage';
import { LoginProps } from '../../../navigator/navigation';

export default function Login({ navigation }: LoginProps) {
    // Manages form state and handles login/navigation
    const [form, setForm] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState<{ email?: string; password?: string }>(
        {}
    );
    const [loading, setLoading] = useState(false);

    const handleChange = (key: 'email' | 'password', value: string) => {
        // Updates form and clears field error
        setForm((prev) => ({ ...prev, [key]: value }));
        setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

    const handleLogin = async () => {
        // Validates inputs, performs mocked login, navigates on success
        const emailError = validateEmail(form.email);
        const passwordError = validatePassword(form.password);
        setErrors({
            email: emailError || undefined,
            password: passwordError || undefined,
        });

        if (!emailError && !passwordError) {
            setLoading(true);
            const response = await login(form.email, form.password);

            if (response.success) {
                saveData(StorageKeys.token, response.data?.token ?? '');
                const encodedUser = JSON.stringify(response.data);
                saveData(StorageKeys.user, encodedUser);
                setLoading(false);
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'Home', params: { screen: 'Dashboard' } }],
                });
            } else {
                setLoading(false);
                Alert.alert('Login Failed', response.message);
            }
        }
    };

    return (

        <KeyboardAvoidingView
            behavior='padding'
            style={{ flex: 1 }}
        >
            <ScrollView

                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
                keyboardDismissMode='on-drag'
                contentContainerStyle={styles.scroll}>
                <Image source={Assets.logo} style={styles.logo} />
                <Text style={styles.heading}>Login</Text>
                <CommonInput
                    inputType="email-address"
                    placeholder="Enter Email"
                    value={form.email}
                    onChangeText={(value) => handleChange('email', value)}
                    error={errors.email}
                    style={styles.input}
                />
                <CommonInput
                    placeholder="Enter Password"
                    secureTextEntry
                    value={form.password}
                    onChangeText={(value) => handleChange('password', value)}
                    error={errors.password}
                    style={styles.input}
                />
                <CommonButton title="Login" onPress={handleLogin} />
                <Loader visible={loading} />
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    scroll: {
        flex: 1,
        padding: 16,
        justifyContent: 'center', // center when small content
    },
    logo: {
        width: width * 0.3,
        height: width * 0.3,
        marginBottom: 20,
        resizeMode: 'contain',
        alignSelf: 'center',
    },
    heading: {
        fontSize: width * 0.07,
        marginBottom: 20,
        fontWeight: '500',
        textAlign: 'center',
        color: '#000',
    },
    input: {
        width: '100%',
        marginBottom: 15,
    },
});
