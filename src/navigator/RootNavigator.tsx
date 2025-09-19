// Root stack that switches between Auth and Home navigators based on token
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import type { RootStackParamList } from "./navigation";
import AuthNavigator from "./auth/AuthNavigator";
import HomeNavigator from "./home/HomeNavigator";
import { useEffect, useState } from "react";
import { getData, StorageKeys } from "../utils/storage";
import Loader from "../components/Loader";

const RootStack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
    // Determines initial stack by checking stored token
    const [loading, setLoading] = useState(true);
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    useEffect(() => {
        // Reads token once and sets login state
        const checkLogin = async () => {
            const token = await getData(StorageKeys.token);
            setIsLoggedIn(!!token);
            setLoading(false);
        };
        checkLogin();
    }, []);

    if (loading) {
        return (
            <Loader visible />
        );
    }

    return (
        <RootStack.Navigator initialRouteName={isLoggedIn ? "Home" : 'Auth'} screenOptions={{ headerShown: false }}>
            <RootStack.Screen name="Home" component={HomeNavigator} />
            <RootStack.Screen name="Auth" component={AuthNavigator} />
        </RootStack.Navigator>
    );
}


