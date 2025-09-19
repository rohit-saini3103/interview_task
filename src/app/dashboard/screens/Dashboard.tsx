// Bottom tab navigator screen that seeds events and hosts Home/Profile tabs
import React, { useEffect } from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { HomeStackParamList } from '../../../navigator/navigation';
import Home from '../../home/screens/Home';
import Profile from '../../profile/screens/Profile';
import { Assets, HomeIcon, ProfileIcon } from '../../../assets/assets';
import { UserProvider } from '../../../context/UserProvider';
import { Colors } from '../../../utils/colors';
import { useEvents } from '../../../context/EventContext';
import { getEventsApi } from '../../../api/events';
import { Image, View } from 'react-native';

const BottomTabNavigator = createBottomTabNavigator<HomeStackParamList>();

export default function Dashboard() {
    // Seeds events context on mount and renders bottom tabs
    const { setEvents } = useEvents();

    useEffect(() => {
        // Fetches mock events once on mount
        const fetchEvents = async () => {
            const data = await getEventsApi();
            setEvents(data);
        };
        fetchEvents();
    }, []);

    return (
        <BottomTabNavigator.Navigator screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: Colors.primaryColor,
            tabBarInactiveTintColor: Colors.greyColor,
        }}>
            <BottomTabNavigator.Screen options={{
                headerShown: true,            // 👈 enable header
                headerTitle: "Home",
                tabBarIcon: ({ color, size }) => (
                    <HomeIcon fill={color} color={color} />
                ),
            }} name="Home" component={Home} />

            <BottomTabNavigator.Screen options={{
                headerShown: true,            // 👈 enable header
                headerTitle: "Profile",
                tabBarIcon: ({ color, size }) => (
                    <ProfileIcon fill={color} color={color} />
                ),
            }} name="Profile" component={Profile} />

        </BottomTabNavigator.Navigator>


    )
}
