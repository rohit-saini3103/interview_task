// React Context for authenticated user state and logout
import { View, Text } from 'react-native'
import React, { createContext, ReactNode, useContext, useState } from 'react'
import { clearDb } from '../utils/storage';

interface UserContextType {
    user: UserModal | null;
    setUser: (user: UserModal | null) => void;
    logout: () => void;
}
const UserContext = createContext<UserContextType | undefined>(undefined);
export const UserProvider = ({ children }: { children: ReactNode }) => {
    // Holds authenticated user and exposes logout
    const [user, setUser] = useState<UserModal | null>(null);
    const logout = () => {
        // Clears user state and storage
        setUser(null);
        clearDb();
    };

    return (
        <UserContext.Provider value={{ user, setUser, logout }}>
            {children}
        </UserContext.Provider>
    );
};

export const useUser = () => {
    // Hook to access user context with guard
    const context = useContext(UserContext);
    if (!context) throw new Error('useUser must be used within a UserProvider');
    return context;
};