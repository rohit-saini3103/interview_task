// Text input with optional password toggle and inline error display
import { View, Text, TextInput, StyleSheet, TextStyle, StyleProp, TextInputProps, ViewStyle, KeyboardType, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { HidePassword, ViewPassword } from '../assets/assets';
import { Colors } from '../utils/colors';
interface CommonInputProps {
    style?: ViewStyle; // for outer container style
    placeholder?: string;
    error?: string;
    onChangeText?: (text: string) => void;
    value?: string;
    secureTextEntry?: boolean;
    inputType?: KeyboardType
}
export default function CommonInput({
    style,
    placeholder,
    error,
    onChangeText,
    value,
    secureTextEntry,
    inputType
}: CommonInputProps) {

    const [isShow, setShow] = useState(secureTextEntry ?? null); // toggles password visibility
    return (
        <View style={[inputStyle.main, style]}>
            <View style={[inputStyle.wrapper, error ? inputStyle.inputError : null]}>
                <TextInput style={inputStyle.input} secureTextEntry={isShow ?? false} keyboardType={inputType} value={value} onChangeText={onChangeText} placeholder={placeholder} />
                {secureTextEntry && <TouchableOpacity onPress={() => setShow(!isShow)}
                >
                    {isShow ? <HidePassword color={Colors.greyColor} /> : <ViewPassword color={Colors.greyColor} />}
                </TouchableOpacity>}
            </View>
            {error ? <Text style={inputStyle.errorText}>{error}</Text> : null}
        </View>


    )
}

const inputStyle = StyleSheet.create({
    wrapper: {
        width: '100%',
        borderWidth: 1,
        borderRadius: 10,
        height: 45,
        paddingRight: 10,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
        marginBottom: 4,

    },
    main: {
        width: '100%'
    },
    inputError: {

        borderColor: "red",
    },
    input: {
        flex: 1,
        paddingLeft: 10,
    },
    errorText: {
        color: "red",
        marginLeft: 5,
        fontSize: 12,
    },

});