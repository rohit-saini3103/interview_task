// Auth stack navigator containing the Login screen
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import React from 'react'
import Login from "../../app/auth/screens/Login";

import type { AuthStackParamList } from "../navigation";

const AuthNavigatorStack = createNativeStackNavigator<AuthStackParamList>()

export default function AuthNavigator() {
    // Provides a single-screen auth flow
    return (
        <AuthNavigatorStack.Navigator initialRouteName="Login" screenOptions={{ headerShown: false }}>
            <AuthNavigatorStack.Screen name="Login" component={Login} />
        </AuthNavigatorStack.Navigator>


    )
}