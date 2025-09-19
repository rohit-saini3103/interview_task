// Home stack navigator hosting the bottom tab Dashboard
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import type { HomeStackParamList } from '../navigation'
import Dashboard from '../../app/dashboard/screens/Dashboard'
import { EventProvider } from '../../context/EventContext'
import { HomeIcon } from '../../assets/assets'
import { Colors } from '../../utils/colors'

const HomeNavigatorStack = createNativeStackNavigator<HomeStackParamList>()

export default function HomeNavigator() {
    // Hosts the Dashboard screen (bottom tabs)
    return (

        <HomeNavigatorStack.Navigator screenOptions={{ headerShown: false }}>
            <HomeNavigatorStack.Screen name="Dashboard" component={Dashboard} />
        </HomeNavigatorStack.Navigator>


    )
}