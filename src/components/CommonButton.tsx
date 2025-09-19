// Reusable primary button with consistent styling
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native'
import React from 'react'
import { Colors } from '../utils/colors'
import { height, width } from '../utils/dimensions'
type Props = {
    title?: string,
    onPress?: () => void
}
export default function CommonButton(props: Props) {
    // Renders a tappable button with label
    return (
        <TouchableOpacity style={style.main} onPress={props.onPress}>
            <Text style={style.title}>{props.title}</Text>
        </TouchableOpacity >

    )
}

const style = StyleSheet.create({
    title: {
        fontSize: width * 0.045,
        color: Colors.white
    },
    main: {
        justifyContent: 'center',
        alignItems: 'center',
        height: height * 0.05,
        borderRadius: 10,
        backgroundColor: Colors.primaryColor,
        width: "100%"
    }
})