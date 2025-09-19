// Navigation type definitions for root, auth, and home stacks
// navigation/types.ts
import { NavigatorScreenParams } from "@react-navigation/native";

export type AuthStackParamList = {
    Login: undefined;
};

export type HomeStackParamList = {
    Dashboard: undefined;
    Home: undefined;
    Profile: undefined;
};

export type RootStackParamList = {
    Auth: NavigatorScreenParams<AuthStackParamList>;
    Home: NavigatorScreenParams<HomeStackParamList>;
};

export type ProfileProps = NativeStackScreenProps<HomeStackParamList, "Profile">;

export type LoginProps = NativeStackScreenProps<AuthStackParamList, "Login">;