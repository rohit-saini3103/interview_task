// Fullscreen modal loader overlay used during async operations
import { View, Text, Modal, StyleSheet, ActivityIndicator } from 'react-native'
import React from 'react'
interface CommonLoaderProps {
    visible: boolean; // show/hide loader
}

export default function Loader({ visible }: CommonLoaderProps) {
    // Shows a centered spinner over a translucent backdrop
    return (
        <Modal
            transparent
            animationType="fade"
            visible={visible}
            statusBarTranslucent
        >
            <View style={styles.overlay}>
                <View style={styles.loaderContainer}>
                    <ActivityIndicator size="large" color="#ffffff" />
                </View>
            </View>
        </Modal>
    )
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.4)", // semi-transparent
        justifyContent: "center",
        alignItems: "center",
    },
    loaderContainer: {
        width: 80,
        height: 80,
        borderRadius: 10,
        backgroundColor: "#333",
        justifyContent: "center",
        alignItems: "center",
    },
});