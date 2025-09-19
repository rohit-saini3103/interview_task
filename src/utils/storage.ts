// Thin wrapper around AsyncStorage for token/user persistence
import AsyncStorage from "@react-native-async-storage/async-storage"

export enum StorageKeys {
    token = 'token',
    user = 'user'
}

export const saveData = async (key: string, value: any) => {
    // Saves a string value by key
    try {
        await AsyncStorage.setItem(key, value);
    } catch (e) {
        console.error('Error saving data', e);
    }
}
export const getData = async (key: string) => {
    // Retrieves a string value by key or null
    try {
        const value = await AsyncStorage.getItem(key);
        return value ?? null;
    } catch (e) {
        console.error('Error reading data', e);
        return null;
    }
}
export const clearDb = async () => {
    // Clears all stored keys (used on logout)
    try {
        await AsyncStorage.clear();
    } catch (e) {
        console.error('Error reading data', e);

    }
}