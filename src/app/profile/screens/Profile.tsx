// Profile screen: loads user from storage and provides logout
import { View, Text, StyleSheet, Image, Alert } from 'react-native'
import React, { useEffect } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context';
import { useUser } from '../../../context/UserProvider';
import UserImage from '../components/UserImage';
import { width } from '../../../utils/dimensions';
import { Colors } from '../../../utils/colors';
import CommonButton from '../../../components/CommonButton';
import { ProfileProps } from '../../../navigator/navigation';
import { getUserApi } from '../../../api/login';


export default function Profile({ navigation }: ProfileProps) {
    // Pulls user from store on mount and handles logout flow
    const { user, logout, setUser } = useUser();

    useEffect(() => {
        // Loads current user details from storage
        const getUserData = async () => {
            const user = await getUserApi();
            if (user) {
                setUser(user)
            }
        }
        getUserData();
    }, [])

    const logoutUser = () => {
        // Confirms and logs the user out, then resets navigation
        Alert.alert(
            'Logout',
            'Are you sure you want to logout?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Logout', style: 'destructive', onPress: () => {
                        logout();
                        navigation.reset({
                            index: 0,
                            routes: [{ name: "Auth", params: { screen: "Login" } }],
                        });
                    }
                },
            ],
            { cancelable: true }
        );
    }
    return (
        <SafeAreaView style={style.safe} >
            <View style={style.main}>
                {user && <UserImage url={user.image} height={width * 0.3} width={width * 0.3} />},
                {user && <Text style={style.userName}>{user?.name}</Text>}
                {user && <Text style={style.email}>{user?.email}</Text>}
                <CommonButton title='Logout' onPress={logoutUser} />
            </View>
        </SafeAreaView>
    )
}


const style = StyleSheet.create({
    main: {
        flex: 1,
        padding: 15, alignItems: 'center',
        marginTop: 30,

    },
    safe: {
        flex: 1,

    },
    userName: {
        marginTop: 15,
        textAlign: 'center',
        fontSize: width * 0.05,
        fontWeight: '500'
    },
    email: {
        flex: 1,
        marginTop: 4,
        textAlign: 'center',
        color: Colors.greyColor,
        fontSize: width * 0.04,
        fontWeight: '500',

    }
});