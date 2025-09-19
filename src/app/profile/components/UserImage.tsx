// Renders a circular user avatar image with optional size overrides
import { View, Text, Image, StyleSheet } from 'react-native'
import React from 'react'
interface ImageProps {
    url: string,
    height?: number,
    width?: number
}
export default function UserImage({ url, height, width }: ImageProps) {
    return (
        <Image source={{ uri: url }} style={style.main} height={height} width={width} />
    )
}

const style = StyleSheet.create({
    main: {
        borderRadius: 60,
        borderWidth: 2,          // optional border
        borderColor: '#007AFF'
    }
});